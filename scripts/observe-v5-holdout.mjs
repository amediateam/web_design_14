// Independent holdout: only public DOM metrics, no source/media retained, no bypass.
import {chromium} from '@playwright/test';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const raw=await readFile(new URL('../evidence/v5/frozen-predictions.json',import.meta.url));const frozen=JSON.parse(raw);
const out={frozenSha256:createHash('sha256').update(raw).digest('hex'),scope:'new widths only; public DOM metrics',requests:{allowed:0,blocked:0},stopped:null,pages:[]};
const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:900,height:900},serviceWorkers:'block'});const page=await context.newPage();
let stop=false;const hosts=new Set(['hashtagpaid.com','www.hashtagpaid.com','framerusercontent.com']);
await context.route('**/*',async route=>{let ok=false;try{const r=route.request(),u=new URL(r.url());ok=u.protocol==='https:'&&hosts.has(u.hostname)&&['GET','HEAD'].includes(r.method())&&!u.username&&!u.password;}catch{}if(!ok||stop||out.requests.allowed>=250){out.requests.blocked++;await route.abort();return;}out.requests.allowed++;await route.continue();});
page.on('response',r=>{if([401,403,429].includes(r.status())){stop=true;out.stopped='HTTP_'+r.status();}});
async function sample(){return page.evaluate(()=>{
 const round=n=>Math.round(n*100)/100;const box=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(round)};
 const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'};
 const norm=s=>s.toLowerCase().replace(/[^a-z]/g,'');const named=[...document.querySelectorAll('[data-framer-name]')];
 const h=[...document.querySelectorAll('h1')].find(visible),nav=[...document.querySelectorAll('nav')].find(visible);let heading=null;if(h){const s=getComputedStyle(h);heading={size:parseFloat(s.fontSize),lineHeight:parseFloat(s.lineHeight),spacing:parseFloat(s.letterSpacing),weight:s.fontWeight,rect:box(h)}}
 const w=named.find(e=>norm(e.getAttribute('data-framer-name')??'')==='photowall'&&visible(e));let wall=null;
 if(w){const r=box(w);const all=[...w.querySelectorAll('img,video')].filter(visible);wall={outer:r,totalMedia:all.length,media:all.slice(0,80).map(e=>{const b=box(e);return{tag:e.tagName.toLowerCase(),relative:[round(b[0]-r[0]),round(b[1]-r[1]),b[2],b[3]]}})}}
 const targets=['CaseCardFan','LogoSwap','RollButton'].map(name=>({name,exact:named.filter(e=>norm(e.getAttribute('data-framer-name')??'')===norm(name)).length,partial:named.filter(e=>norm(e.getAttribute('data-framer-name')??'').includes(norm(name))).length}));
 return{width:innerWidth,heading,nav:nav?box(nav):null,wall,targets,fonts:document.fonts.status};
});}
try{for(const path of ['/','/case-studies']){if(stop||out.requests.allowed>=250)break;const row={path,status:null,samples:[]};out.pages.push(row);try{const r=await page.goto('https://hashtagpaid.com'+path,{waitUntil:'domcontentloaded',timeout:30000});row.status=r?.status()??null;if(!r?.ok()||stop)break;await page.waitForTimeout(700);for(const width of frozen.holdoutWidths){if(stop)break;await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(350);if(stop)break;row.samples.push(await sample());}}catch(e){row.error=String(e.name);if(stop)break;}}}finally{await browser.close();await mkdir('audit-output',{recursive:true});await writeFile('audit-output/v5-holdout.json',JSON.stringify(out,null,2));console.log(JSON.stringify({pages:out.pages.map(p=>({path:p.path,status:p.status,samples:p.samples.length,error:p.error})),requests:out.requests,stopped:out.stopped}));}

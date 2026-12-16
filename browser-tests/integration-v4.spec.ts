import {test,expect} from '@playwright/test';
const path='/research/integration';
// Offscreen sandboxed frames may throttle rAF indefinitely. Validate the actual PNG instead.
async function captureNavigationVerified(page:import('@playwright/test').Page,width:number,info:import('@playwright/test').TestInfo){
 const frame=page.locator('iframe[title="Fixed navigation experiment"]');
 const nav=page.frameLocator('iframe[title="Fixed navigation experiment"]').locator('nav');
 await frame.scrollIntoViewIfNeeded();
 await expect(frame).toBeInViewport();
 await expect(nav).toHaveText('Creator laboratory');
 await expect(nav).toHaveCSS('position','fixed');
 await expect(nav).toHaveCSS('min-height',width>=1200?'68px':'60px');
 await expect(nav).toHaveCSS('top',width===390?'16px':'30px');
 await expect(nav).toBeVisible();
 let last:{matching:number;total:number;x:number;y:number;imageWidth:number;imageHeight:number}|undefined;
 for(let attempt=1;attempt<=3;attempt++){
  await frame.scrollIntoViewIfNeeded();
  const box=await nav.boundingBox();
  if(!box)throw new Error('Navigation bounding box missing');
  const scroll=await page.evaluate(()=>({x:scrollX,y:scrollY}));
  const x=Math.floor(box.x+scroll.x+20),y=Math.floor(box.y+scroll.y+20);
  const png=await page.screenshot({path:info.outputPath('v4.png'),fullPage:true,animations:'disabled',scale:'css'});
  last=await page.evaluate(async({data,x,y})=>{
   const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
   const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
   const canvas=document.createElement('canvas');canvas.width=24;canvas.height=16;
   const ctx=canvas.getContext('2d')!;
   ctx.drawImage(bitmap,-x,-y);
   const imageWidth=bitmap.width,imageHeight=bitmap.height;bitmap.close();
   const rgba=ctx.getImageData(0,0,24,16).data;let matching=0;
   for(let i=0;i<rgba.length;i+=4)if(Math.abs(rgba[i]-215)<=2&&Math.abs(rgba[i+1]-242)<=2&&Math.abs(rgba[i+2]-139)<=2&&rgba[i+3]===255)matching++;
   return {matching,total:384,x,y,imageWidth,imageHeight};
  },{data:png.toString('base64'),x,y});
  if(last.matching/last.total>=.95){await info.attach('v4-navigation-pixels',{body:JSON.stringify({width,attempt,...last}),contentType:'application/json'});return;}
 }
 await info.attach('v4-navigation-pixels-failed',{body:JSON.stringify({width,...last}),contentType:'application/json'});
 expect(last!.matching/last!.total,'Actual PNG navigation fill coverage').toBeGreaterThanOrEqual(.95);
}

for(const [width,home,cases,wall] of [[390,44,36,383.41],[1024,72,52,538.05],[1440,97,72,759.91]])test('V4 calibration '+width,async({page},info)=>{const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width,height:900});await page.goto(path);await page.getByLabel('Calibration width').selectOption(String(width));await expect(page.locator('[data-profile]')).toHaveText('V3_CALIBRATION');await expect(page.getByTestId('home-type')).toHaveCSS('font-size',home+'px');await expect(page.getByTestId('cases-type')).toHaveCSS('font-size',cases+'px');const measured=await page.getByTestId('wall-envelope').evaluate(e=>e.getBoundingClientRect().height);expect(Math.abs(measured-wall)).toBeLessThan(.05);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);expect(errors).toEqual([]);await info.attach('v4-geometry',{body:JSON.stringify({width,home,cases,wall,measured,errors}),contentType:'application/json'});await captureNavigationVerified(page,width,info);});
for(const [width,home,cases,wall,count] of [[810,72,52,547.7,5],[1200,97,72,631.91,7]])test('V4 measured holdout profile '+width,async({page},info)=>{await page.setViewportSize({width,height:900});await page.goto(path);await page.getByLabel('Calibration width').selectOption(String(width));await expect(page.locator('[data-profile]')).toHaveText('V4_OBSERVED');await expect(page.getByTestId('home-type')).toHaveCSS('font-size',home+'px');await expect(page.getByTestId('cases-type')).toHaveCSS('font-size',cases+'px');const el=page.getByTestId('wall-envelope');await expect(el.locator('.v4tile')).toHaveCount(count);const measured=await el.evaluate(e=>e.getBoundingClientRect().height);expect(Math.abs(measured-wall)).toBeLessThan(.05);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);await info.attach('v4-geometry',{body:JSON.stringify({width,home,cases,wall,measured,count}),contentType:'application/json'});await captureNavigationVerified(page,width,info);});
test('V4 unknown width stays hypothesis',async({page})=>{await page.goto(path);await page.getByLabel('Calibration width').selectOption('900');await expect(page.locator('[data-profile]')).toHaveText('INTERPOLATED_HYPOTHESIS');});
test('V4 fixed navigation within isolated frame',async({page})=>{await page.goto(path);const nav=page.frameLocator('iframe[title="Fixed navigation experiment"]').locator('nav');await expect(nav).toBeVisible();const before=await nav.evaluate(e=>({y:e.getBoundingClientRect().y,position:getComputedStyle(e).position}));await nav.evaluate(e=>e.ownerDocument.defaultView!.scrollTo(0,500));const after=await nav.evaluate(e=>({y:e.getBoundingClientRect().y,scroll:e.ownerDocument.defaultView!.scrollY}));expect(before.position).toBe('fixed');expect(after.scroll).toBe(500);expect(after.y).toBe(before.y);});
test('V4 CTA transition declarations',async({page})=>{await page.goto(path);const b=page.getByRole('button',{name:'Reset calibration'});await expect(b).toHaveCSS('transition-duration','0.5s, 0.3s');await b.hover();await expect.poll(()=>b.evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).a)).toBeGreaterThan(1.03);});
test('V4 reduced motion and reset',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.goto(path);await page.getByLabel('Calibration width').selectOption('1440');const b=page.getByRole('button',{name:'Reset calibration'});await b.click();await expect(page.getByLabel('Calibration width')).toHaveValue('390');await expect(b).toHaveCSS('transition-duration','0s');});
test('V4 no external resource requests',async({page})=>{const outside:string[]=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/'))outside.push(r.url());});await page.goto(path);await expect(page.getByRole('heading',{name:'Geometry integration laboratory'})).toBeVisible();expect(outside).toEqual([]);});

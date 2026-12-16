import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const routes=JSON.parse(readFileSync(new URL('../src/config/routes.json',import.meta.url),'utf8')) as {path:string;label:string;kind:string}[];
for(const width of [390,768,1440]) for(const r of routes){
 test('local geometry '+width+' '+r.path,async({page},info)=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width,height:900});await page.goto(r.path);
  await expect(page.locator('main h1')).toBeVisible();
  const geometry=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,headings:document.querySelectorAll('main h1').length,main:!!document.querySelector('main'),navigation:!!document.querySelector('nav')}));
  expect(geometry.scrollWidth).toBeLessThanOrEqual(width);expect(geometry.headings).toBe(1);expect(geometry.main).toBe(true);expect(geometry.navigation).toBe(!r.path.startsWith('/join'));expect(errors).toEqual([]);
  await info.attach('geometry',{body:JSON.stringify({route:r.path,width,...geometry,errors}),contentType:'application/json'});
  await page.screenshot({path:info.outputPath('local.png'),fullPage:true,animations:'disabled'});
 });
}
test('mobile Escape closes menu',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/');const menu=page.getByRole('button',{name:'Menu'});await menu.click();await expect(menu).toHaveAttribute('aria-expanded','true');await page.keyboard.press('Escape');await expect(menu).toHaveAttribute('aria-expanded','false');});

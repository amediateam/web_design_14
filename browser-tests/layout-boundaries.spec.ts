import {test,expect} from '@playwright/test';
for(const [width,cols] of [[809,1],[810,2],[1199,2],[1200,3]]){
 test('local boundary '+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto('/');await expect(page.locator('main h1')).toBeVisible();const count=await page.locator('.art').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);expect(count).toBe(cols);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);});
}
for(const path of ['/join','/join/brands'])test('focused shell '+path,async({page})=>{await page.goto(path);await expect(page.locator('main h1')).toBeVisible();await expect(page.locator('header nav')).toHaveCount(0);await expect(page.locator('footer')).toHaveCount(0);await expect(page.getByRole('link',{name:'Return home'})).toBeVisible();await expect(page.locator('.notice')).toBeVisible();});

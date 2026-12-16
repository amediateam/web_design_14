import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const routes=JSON.parse(readFileSync(new URL('../src/config/routes.json',import.meta.url),'utf8')) as {path:string;label:string;kind:string}[];
for(const r of routes){test('route '+r.path,async({page})=>{await page.goto(r.path);await expect(page.locator('main h1')).toBeVisible();await expect(page.getByText('Independent research demo — no affiliation or live services.')).toBeVisible();});}
test('mobile navigation',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/');await page.getByRole('button',{name:'Menu'}).click();await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Creators'}).click();await expect(page).toHaveURL(/creators$/);await expect(page.getByRole('button',{name:'Menu'})).toHaveAttribute('aria-expanded','false');});
test('resource search',async({page})=>{await page.goto('/resources');await page.getByRole('searchbox').fill('brief');await expect(page.getByRole('status')).toHaveText('1 results');});
test('demo has no account submission',async({page})=>{await page.goto('/join/brands');await page.getByRole('button',{name:'Open local preview'}).first().click();await expect(page.getByRole('status')).toContainText('Nothing was submitted');});
test('unknown route',async({page})=>{await page.goto('/unobserved-route');await expect(page.getByRole('heading',{name:'Page not available'})).toBeVisible();});

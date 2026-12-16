import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const routes=JSON.parse(readFileSync(new URL('../src/config/routes.json',import.meta.url)));
test('14 unique observed public routes',()=>{assert.equal(routes.length,14);assert.equal(new Set(routes.map(r=>r.path)).size,routes.length);assert.ok(routes.every(r=>r.path.startsWith('/')));});
test('required route families',()=>{for(const path of ['/','/creators','/resources','/case-studies','/company','/join','/join/brands','/privacy','/terms','/cookie-policy'])assert.ok(routes.some(r=>r.path===path));assert.equal(routes.filter(r=>r.kind==='partner').length,4);});

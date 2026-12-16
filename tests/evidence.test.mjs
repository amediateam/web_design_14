import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const data=JSON.parse(readFileSync(new URL('../evidence/v2/v1-inventory.json',import.meta.url)));
test('historical inventory 15 successful responses',()=>{assert.equal(data.records.length,15);assert.ok(data.records.every(r=>r.status===200&&/^[a-f0-9]{64}$/.test(r.sha256)));});
test('seven empty maps never imply recovered source',()=>{const maps=data.records.filter(r=>r.kind==='map');assert.equal(maps.length,7);assert.ok(maps.every(r=>r.validMap&&r.sourceCount===0&&r.embeddedSourceCount===0));assert.equal(new Set(maps.map(r=>r.sha256)).size,1);});

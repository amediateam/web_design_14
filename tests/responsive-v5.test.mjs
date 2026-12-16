import test from 'node:test';import assert from 'node:assert/strict';import {predict,heading,ctaScale,wallColumns,holdoutWidths} from '../src/research/v5/engine.mjs';
for(const [w,c,g] of [[390,187,16],[810,254,24],[1200,282,24],[1440,342,24]])test('V5 geometry calibration '+w,()=>{const p=predict(w);assert.equal(p.card,c);assert.equal(p.gap,g);assert.ok(Math.abs(p.video-c*57/64)<1e-9);assert.equal(p.image,2*p.video+g);});
test('V5 breakpoint candidate',()=>{assert.deepEqual([809,810,1199,1200].map(w=>heading(w,'home').size),[44,72,72,97]);assert.deepEqual([809,810,1199,1200].map(w=>heading(w,'cases').size),[36,52,52,72]);});
test('V5 frozen holdout non-overlap',()=>{assert.equal(holdoutWidths.length,8);assert.ok(holdoutWidths.every(w=>![390,810,1024,1200,1440].includes(w)));});
test('V5 CTA endpoints and overshoot',()=>{assert.equal(ctaScale(0),1);assert.equal(ctaScale(500),1.04);assert.ok(ctaScale(250)>1.04);});
test('V5 geometry pitch and input guards',()=>{const p=predict(900),cols=wallColumns(900);assert.ok(Math.abs(cols[1].x-cols[0].x-p.card-p.gap)<1e-9);assert.throws(()=>predict(NaN));assert.throws(()=>wallColumns(900,0));});

import {resolveGeometry,resolvedWallColumns} from '../src/research/v5/engine.mjs';
test('V5 measured 809 correction does not alter frozen prediction',()=>{assert.equal(predict(809).columns,2);const p=resolveGeometry(809);assert.equal(p.columns,3);assert.equal(p.gap,24);assert.equal(p.wall,547.03);assert.equal(p.classification,'OBSERVED_V5_PROFILE');assert.ok(Math.abs(resolvedWallColumns(809)[1].x-resolvedWallColumns(809)[0].x-277.66)<1e-8);});
test('V5 unresolved transition brackets are explicit',()=>{assert.equal(resolveGeometry(700).classification,'UNRESOLVED_COLUMN_INTERVAL');assert.equal(resolveGeometry(950).classification,'UNRESOLVED_COLUMN_INTERVAL');assert.equal(resolveGeometry(1000).classification,'OBSERVED_V5_PROFILE');});

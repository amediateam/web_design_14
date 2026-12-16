import test from 'node:test';import assert from 'node:assert/strict';import {predict,heading,ctaScale,wallColumns,holdoutWidths} from '../src/research/v5/engine.mjs';
for(const [w,c,g] of [[390,187,16],[810,254,24],[1200,282,24],[1440,342,24]])test('V5 geometry calibration '+w,()=>{const p=predict(w);assert.equal(p.card,c);assert.equal(p.gap,g);assert.ok(Math.abs(p.video-c*57/64)<1e-9);assert.equal(p.image,2*p.video+g);});
test('V5 breakpoint candidate',()=>{assert.deepEqual([809,810,1199,1200].map(w=>heading(w,'home').size),[44,72,72,97]);assert.deepEqual([809,810,1199,1200].map(w=>heading(w,'cases').size),[36,52,52,72]);});
test('V5 frozen holdout non-overlap',()=>{assert.equal(holdoutWidths.length,8);assert.ok(holdoutWidths.every(w=>![390,810,1024,1200,1440].includes(w)));});
test('V5 CTA endpoints and overshoot',()=>{assert.equal(ctaScale(0),1);assert.equal(ctaScale(500),1.04);assert.ok(ctaScale(250)>1.04);});
test('V5 geometry pitch and input guards',()=>{const p=predict(900),cols=wallColumns(900);assert.ok(Math.abs(cols[1].x-cols[0].x-p.card-p.gap)<1e-9);assert.throws(()=>predict(NaN));assert.throws(()=>wallColumns(900,0));});

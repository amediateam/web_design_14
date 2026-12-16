import test from 'node:test';import assert from 'node:assert/strict';import {residual,sample,models,widths} from '../src/research/v14/progress.mjs';
test('V14 model endpoint bounds',()=>{for(const k of Object.keys(models)){assert.equal(residual(k,-100,2),1);assert.ok(residual(k,10000,2)<1e-8)}});
test('V14 delayed symmetric groups',()=>{assert.equal(residual('over',100,0),1);assert.equal(residual('over',300,0),residual('over',300,4));assert.ok(residual('over',300,0)>residual('over',300,2))});
test('V14 explicit quantization candidate',()=>{assert.equal(residual('over',125,2,20),residual('over',120,2));assert.notEqual(residual('over',125,2),residual('over',125,2,20))});
test('V14 shared progress local endpoints',()=>{const a=sample(485,0,-100),b=sample(485,0,10000);assert.equal(a.x,0);assert.equal(a.angle,2);assert.ok(b.x<0);assert.ok(Math.abs(b.angle-6)<1e-8);assert.ok(widths.length===10)});
test('V14 invalid clock and model',()=>{assert.throws(()=>residual('bad',100,2));assert.throws(()=>residual('over',NaN,2));assert.throws(()=>residual('over',100,5));assert.throws(()=>residual('over',100,2,-1))});

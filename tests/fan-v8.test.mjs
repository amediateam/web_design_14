import test from 'node:test';import assert from 'node:assert/strict';import {fanProfile,cardTransform,decompose,lifecycle,nextIndex} from '../src/research/v8/fan.mjs';
test('V8 historical anchor',()=>{const p=fanProfile(850);assert.equal(p.step,157.2);assert.deepEqual([0,1,2,3,4].map(i=>cardTransform(p,i).x),[314.4,157.2,0,-157.2,-314.4]);assert.deepEqual([0,1,2,3,4].map(i=>cardTransform(p,i).angle),[2,-2,2,-2,2]);});
test('V8 candidates are different off anchor',()=>{assert.notEqual(fanProfile(390).step,fanProfile(390,'fixed').step);assert.equal(fanProfile(1440,'fixed').y,39.6);});
test('V8 matrix decomposition',()=>{const p=decompose([.999391,.0348995,-.0348995,.999391,314.4,39.6]);assert.ok(Math.abs(p.angle-2)<.001);assert.ok(Math.abs(p.scaleX-1)<.001);assert.equal(p.x,314.4);});
test('V8 lifecycle does not infer playing from loop flag',()=>{assert.equal(lifecycle({readyState:0,paused:true,currentTime:0}),'UNLOADED');assert.equal(lifecycle({readyState:4,paused:true,currentTime:0}),'READY_PAUSED');assert.equal(lifecycle({readyState:4,paused:false,currentTime:0}),'PLAYBACK_CANDIDATE');});
test('V8 lifecycle errors and validation',()=>{assert.equal(lifecycle({readyState:0,paused:true,currentTime:0,error:true}),'ERROR');assert.throws(()=>lifecycle({readyState:5,paused:true,currentTime:0}));assert.throws(()=>decompose([1,2]));});
test('V8 selection wraps',()=>{assert.equal(nextIndex(0,-1),4);assert.equal(nextIndex(4,1),0);});

import {observedFan,stateCard,transition} from '../src/research/v8/fan.mjs';
test('V8 observed layer preserves rejected candidate',()=>{assert.equal(observedFan(390).step,130.9);assert.notEqual(fanProfile(390).step,130.9);assert.equal(observedFan(850).classification,'INTERPOLATED_LOCAL_HYPOTHESIS');});
test('V8 stack compensates matrix offset',()=>{const p=observedFan(1024);for(let i=0;i<5;i++){const c=stateCard(p,i,'stacked');assert.equal(c.baseX+c.x,0);}});
test('V8 sampled spread and engagement',()=>{const p=observedFan(1024);assert.equal(stateCard(p,2).angle,-3.5);assert.equal(stateCard(p,0,'spread',true).x,-49.0681);assert.equal(transition.ms,600);});

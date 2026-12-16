import test from 'node:test';import assert from 'node:assert/strict';import {sample,easing,aabb,overlap} from '../src/research/v9/transition.mjs';
test('V9 easing endpoints',()=>{assert.equal(easing(0),0);assert.equal(easing(1),1);assert.ok(easing(.5)>.5)});
test('V9 reveal starts stacked and ends spread',()=>{for(let i=0;i<5;i++){assert.equal(sample(1024,i,'reveal',0).x,0);assert.equal(sample(1024,i,'reveal',600).x,sample(1024,i).x)}});
test('V9 engage and leave reverse endpoints',()=>{for(let i=0;i<5;i++){assert.equal(sample(1024,i,'engage',600).x,sample(1024,i,'leave',0).x);assert.equal(sample(1024,i,'leave',600).x,sample(1024,i).x)}assert.equal(sample(1024,2,'engage').z,6)});
test('V9 overlap is symmetric nonnegative',()=>{const a=aabb(sample(1024,0,'stacked')),b=aabb(sample(1024,1,'stacked'));assert.ok(overlap(a,b)>0);assert.equal(overlap(a,b),overlap(b,a));assert.equal(overlap(a,{...b,x:10000}),0)});
test('V9 invalid state rejected',()=>assert.throws(()=>sample(1024,0,'invalid')));

import {endpointFit,calibratedSample} from '../src/research/v9/transition.mjs';
test('V9 sampled endpoint fit is restricted to measured widths',()=>{assert.equal(endpointFit(1100,2,true),null);assert.equal(endpointFit(900,2,true).y,-13.92);assert.ok(Math.abs(endpointFit(1280,0,true).x-(-460.8125-52.9297))<.002);assert.equal(endpointFit(900,2,true).angle,0);assert.equal(calibratedSample(900,2,'engage',600).z,6);assert.equal(calibratedSample(900,2,'leave',600).y,-38.28);});

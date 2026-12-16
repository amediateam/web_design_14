import test from 'node:test';import assert from 'node:assert/strict';import {layout,conditional,activeTrace,widths} from '../src/research/v12/layout.mjs';
test('V12 frozen candidate boundaries',()=>{assert.deepEqual([599,600,1079,1080].map(w=>layout(w).tier),[0,1,1,2]);assert.deepEqual([809,810,1199,1200].map(w=>layout(w).padding),[20,32,32,64]);});
test('V12 max width and mobile cap',()=>{assert.equal(layout(1550).C,1272);assert.equal(layout(550).cardWidth,320);assert.equal(layout(550).pitch,176);});
test('V12 conditional formula independent of viewport',()=>{assert.equal(conditional(990,1).cardWidth,300);assert.equal(conditional(1110,2).cardWidth,300);assert.equal(conditional(990,1).pitch,198)});
test('V12 inactive frames not active motion',()=>{assert.deepEqual(activeTrace([[1,2],[1,2]]),{active:false,max:0});assert.equal(activeTrace([[1,2],[1,3]]).active,true);assert.throws(()=>activeTrace([[1],[1,2]]));});
test('V12 separate new widths',()=>{assert.equal(widths.length,9);assert.ok(widths.every(w=>![550,750,875,1050,1320,1550].includes(w)));assert.throws(()=>layout(NaN));});

import {observedLayout,conditionalHeight} from '../src/research/v12/layout.mjs';
test('V12 discovered boundaries preserve rejected frozen forecast',()=>{assert.deepEqual([679,680,1063,1064].map(w=>observedLayout(w).tier),[0,1,1,2]);assert.equal(layout(625).tier,1);assert.equal(observedLayout(625).tier,0);assert.equal(layout(1065).tier,1);assert.equal(observedLayout(1065).tier,2);});
test('V12 conditional child-height sum',()=>{assert.ok(Math.abs(conditionalHeight({top:32,bottom:32,logo:40,media:270.219,label:19.2031,tier:0})-433.422)<.001);assert.ok(Math.abs(conditionalHeight({top:20,bottom:20,logo:31.8125,media:197.656,label:19.2031,tier:1})-316.672)<.001);});

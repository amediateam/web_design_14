import test from 'node:test';import assert from 'node:assert/strict';import {pose,differentiate,windowFor} from '../src/research/v15/fan.mjs';
test('V15 integrated geometry and reveal endpoints',()=>{const a=pose(920,0,-100),b=pose(920,0,10000);assert.equal(a.x,0);assert.ok(Math.abs(b.x+2*b.pitch)<1e-8);assert.equal(a.cardHeight,b.cardHeight)});
test('V15 conditional engaged endpoints',()=>{const a=pose(920,0,10000,'over',true);assert.ok(Math.abs(a.x+2*a.pitch+.17*a.cardWidth)<1e-8);assert.equal(pose(920,2,1600,'over',true).z,6)});
test('V15 actual interval derivative',()=>{const d=differentiate([0,100,300],[0,.1,.3]);assert.ok(d.velocity.every(x=>Math.abs(x-1)<1e-10));assert.ok(Math.abs(d.acceleration[0])<1e-10)});
test('V15 fixed diagnostic windows',()=>{assert.equal(windowFor(160,0),'early');assert.equal(windowFor(660,0),'tail');assert.equal(windowFor(400,2),'other');assert.throws(()=>differentiate([0,0,1],[0,1,2]))});

test('V15 observed engaged scale without baseline mutation',()=>{for(let i=0;i<5;i++){assert.equal(pose(920,i,1600,'over',true).scale,i===2?1.05:.97);assert.equal(pose(920,i,1600,'over',false).scale,1)}});

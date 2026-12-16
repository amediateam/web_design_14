import test from 'node:test';import assert from 'node:assert/strict';import {candidate,columnAt,stagger,delayCandidate,widths} from '../src/research/v6/phase.mjs';
test('frozen proposed transitions',()=>{assert.deepEqual([767,768,959,960].map(w=>candidate(w).columns),[2,3,3,4]);assert.equal(candidate(809).columns,3);});
test('repeat and vertical offsets',()=>{const p=candidate(800),c=[0,1,2,3,4].map(i=>columnAt(p,i));assert.deepEqual(c.map(v=>v.paired),[false,true,false,true,false]);assert.deepEqual(c.map(v=>Number(v.y.toFixed(6))),[35.2,0,35.2,70.4,35.2]);assert.ok(Math.abs(c[1].x-c[0].x-p.card-p.gap)<1e-9);});
test('70ms candidate admits ambiguous bases',()=>{assert.equal(stagger(3,250),460);assert.equal(delayCandidate(460).length,2);assert.deepEqual(delayCandidate(60),[]);});
test('holdout list separate from V5 widths',()=>{assert.ok(widths.every(w=>![375,600,809,900,1000,1199,1280,1600,390,810,1024,1200,1440].includes(w)));});
test('invalid arguments',()=>{assert.throws(()=>candidate(NaN));assert.throws(()=>columnAt(candidate(800),-1));assert.throws(()=>stagger(-1));});

import {periodColumn} from '../src/research/v6/phase.mjs';
test('21-column historical fit preserves rejected four-column hypothesis',()=>{const p=candidate(800);assert.equal(periodColumn(p,7).y,0);assert.notEqual(columnAt(p,7).y,0);for(let i=0;i<21;i++){const a=periodColumn(p,i),b=periodColumn(p,i+21);assert.equal(a.paired,b.paired);assert.equal(a.y,b.y);assert.ok(Math.abs(b.x-a.x-21*(p.card+p.gap))<1e-8);}});

import {resolvedPhase} from '../src/research/v6/phase.mjs';
test('refined observed integer transitions retain rejected 960 prediction',()=>{assert.deepEqual([767,768,991,992].map(w=>resolvedPhase(w).columns),[2,3,3,4]);assert.equal(candidate(960).columns,4);assert.equal(resolvedPhase(960).columns,3);});

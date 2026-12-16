import test from 'node:test';import assert from 'node:assert/strict';import {composition,profile,bracket,widths} from '../src/research/v13/height.mjs';
test('V13 composition mobile cap',()=>{const p=composition(320,0);assert.equal(p.logo,40);assert.ok(Math.abs(p.cardHeight-433.4222222222)<.001)});
test('V13 tier geometry',()=>{assert.deepEqual([679,680,1063,1064].map(w=>profile(w).tier),[0,1,1,2]);assert.equal(profile(1700).C,1272)});
test('V13 media and height sum',()=>{for(const w of widths){const p=profile(w);assert.ok(Math.abs(p.media/(p.cardWidth-2*p.p)-19/18)<1e-9);assert.equal(p.cardHeight,2*p.p+p.logo+p.media+p.label+p.gaps)}});
test('V13 activation bracket not inferred on static trace',()=>{assert.equal(bracket([0,16,32],[2,2,2]),null);assert.deepEqual(bracket([0,16,32],[2,2,1]),[16,32]);assert.throws(()=>bracket([1,1],[1,2]));});
test('V13 invalid dimensions',()=>assert.throws(()=>composition(0,1)));

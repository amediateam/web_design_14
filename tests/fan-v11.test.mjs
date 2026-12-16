import test from 'node:test';import assert from 'node:assert/strict';import {conditionalPitch,pitchRatio,springResidual,revealResidual,quantize} from '../src/research/v11/constraints.mjs';
test('V11 pitch tier candidate',()=>{assert.deepEqual([599,600,1023,1024].map(pitchRatio),[.55,.66,.66,.74]);assert.equal(conditionalPitch(875,250),165);});
test('V11 spring branches initial condition and convergence',()=>{for(const zeta of [.5,1,2]){assert.ok(Math.abs(springResidual(0,{zeta})-1)<1e-9);assert.ok(Math.abs(springResidual(10000,{zeta}))<1e-6)}});
test('V11 delay and symmetric residual',()=>{assert.equal(revealResidual(0,100),1);assert.equal(revealResidual(0,600),revealResidual(4,600));assert.equal(revealResidual(1,600),revealResidual(3,600));assert.equal(revealResidual(2,600),0)});
test('V11 quantization only when requested',()=>{assert.equal(quantize(125,20),120);assert.equal(quantize(125,20,5),125);assert.throws(()=>quantize(10,0))});
test('V11 input guards',()=>{assert.throws(()=>conditionalPitch(0,250));assert.throws(()=>springResidual(1,{omega:0}));assert.throws(()=>revealResidual(5,0))});

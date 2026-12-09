import {test} from 'node:test';
import assert from 'node:assert/strict';
import fc from 'fast-check';
import {calculate} from '../src/calculator.mjs';

const configurations=fc.record({
 parameters:fc.integer({min:1,max:70}),
 bits:fc.constantFrom(2,3,4,5,6,8,16,32),
 layers:fc.integer({min:1,max:96}),
 kvHeads:fc.constantFrom(1,2,4,8,16),
 headDim:fc.constantFrom(64,128,256),
 context:fc.integer({min:1,max:32768}),
 batch:fc.integer({min:1,max:16}),
 cacheBytes:fc.constantFrom(.25,.5,1,2,4),
 overhead:fc.integer({min:0,max:50}),
 blockSize:fc.constantFrom(1,8,16,32),
 cacheExtraPct:fc.integer({min:0,max:30})
});
const options={seed:20261209,numRuns:1000};
test('property: allocated storage covers logical cache and totals are finite',()=>{
 fc.assert(fc.property(configurations,p=>{
  const r=calculate(p);
  assert.ok(Number.isFinite(r.total)&&r.total>0);
  assert.ok(r.kvAllocated>=r.kvLogical);
  assert.ok(r.kv>=r.kvAllocated);
  assert.equal(r.gib,r.total/2**30);
 }),options);
});
test('property: increasing batch or context never decreases total storage',()=>{
 fc.assert(fc.property(configurations,p=>{
  const r=calculate(p);
  assert.ok(calculate({...p,batch:p.batch+1}).total>=r.total);
  assert.ok(calculate({...p,context:p.context+1}).total>=r.total);
 }),options);
});
test('property: invalid nonpositive batch is rejected',()=>{
 fc.assert(fc.property(configurations,fc.integer({min:-100,max:0}),(p,batch)=>{
  assert.throws(()=>calculate({...p,batch}));
 }),options);
});

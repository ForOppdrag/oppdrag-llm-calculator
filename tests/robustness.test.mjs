import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../src/calculator.mjs';

const base={parameters:8,bits:4,layers:32,kvHeads:8,queryHeads:32,headDim:128,context:8192,batch:1,cacheBytes:2,overhead:15};
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};}

test('seeded valid configurations preserve memory invariants',()=>{
 const next=rng(20261209);
 const integer=(n)=>1+Math.floor(next()*n);
 for(let i=0;i<1000;i++){
  const layers=integer(80),kvHeads=integer(16),context=integer(65536);
  const p={...base,parameters:integer(70),layers,kvHeads,queryHeads:kvHeads*integer(4),context,batch:integer(8),bits:[2,3,4,5,6,8,16,32][integer(8)-1],window:integer(context),windowLayers:integer(layers)-1,blockSize:integer(64),cacheExtraPct:integer(30),unquantizedPct:integer(101)-1,scaleBytes:2,zeroBytes:.5,activationGiB:next()*4,runtimeGiB:next()*4,gpuGiB:24};
  const r=calculate(p);
  for(const [key,value] of Object.entries(r)){
   if(typeof value==='number'){assert.ok(Number.isFinite(value),key);if(key!=='headroomGiB')assert.ok(value>=0,key);}
  }
  assert.ok(r.kvAllocated>=r.kvLogical);
  assert.equal(r.weights,r.payload+r.metadata);
  assert.equal(r.kv,r.kvAllocated+r.kvMetadata);
  assert.equal(r.gb,r.total/1e9);
  assert.equal(r.gib,r.total/2**30);
  assert.equal(r.headroomGiB,p.gpuGiB-r.gib);
  assert.ok(calculate({...p,batch:p.batch+1}).total>=r.total);
 }
});

test('reject invalid numeric and type inputs',()=>{
 for(const key of Object.keys(base)){
  for(const value of [NaN,Infinity,-Infinity,-1,null,undefined,'1',{},[]]){
   // queryHeads has a documented default when undefined.
   if(key==='queryHeads'&&value===undefined)continue;
   assert.throws(()=>calculate({...base,[key]:value}),undefined,key+': '+String(value));
  }
 }
});

test('reject overflow and unsupported architecture',()=>{
 for(const p of [{parameters:1e100},{context:Number.MAX_SAFE_INTEGER},{batch:Number.MAX_SAFE_INTEGER},{bits:7},{cacheBytes:3},{windowLayers:1,window:0},{queryHeads:31},{unquantizedBits:4}]){
  assert.throws(()=>calculate({...base,...p}));
 }
});

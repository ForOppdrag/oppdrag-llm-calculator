// Analytical storage model inspired by GQA, PagedAttention, GPTQ and AWQ.
// See SCIENCE.md. Runtime inputs are assumptions, not predictions.
export function calculate({parameters,bits,layers,kvHeads,headDim,context,batch,cacheBytes,overhead,queryHeads=kvHeads,unquantizedPct=0,unquantizedBits=16,groupSize=128,scaleBytes=0,zeroBytes=0,blockSize=1,window=0,windowLayers=0,activationGiB=0,runtimeGiB=0,cacheExtraPct=0,gpuGiB=0}) {
 const vals={parameters,bits,layers,kvHeads,headDim,context,batch,cacheBytes,overhead,queryHeads,unquantizedPct,unquantizedBits,groupSize,scaleBytes,zeroBytes,blockSize,window,windowLayers,activationGiB,runtimeGiB,cacheExtraPct,gpuGiB};
 for(const [k,v] of Object.entries(vals)) if(!Number.isFinite(v)||v<0) throw Error(`Invalid ${k}`);
 for(const k of ['layers','kvHeads','headDim','context','batch','queryHeads','groupSize','blockSize']) if(!Number.isSafeInteger(vals[k])||vals[k]<1) throw Error(`Invalid ${k}`);
 for(const k of ['window','windowLayers']) if(!Number.isSafeInteger(vals[k])) throw Error(`Invalid ${k}`);
 if(parameters<=0||![2,3,4,5,6,8,16,32].includes(bits)||![8,16,32].includes(unquantizedBits)||![.25,.5,1,2,4].includes(cacheBytes)||unquantizedPct>100||queryHeads%kvHeads||windowLayers>layers||(windowLayers>0&&!window)) throw Error('Unsupported configuration');
 const n=parameters*1e9, nu=Math.round(n*unquantizedPct/100), nq=Math.round(n)-nu;
 const payload=(nq*bits+nu*unquantizedBits)/8;
 const metadata=Math.ceil(nq/groupSize)*(scaleBytes+zeroBytes);
 const weights=payload+metadata;
 const activeWindow=windowLayers?Math.min(window,context):context;
 const tokens=(layers-windowLayers)*context+windowLayers*activeWindow;
 const allocatedTokens=(layers-windowLayers)*Math.ceil(context/blockSize)*blockSize+windowLayers*Math.ceil(activeWindow/blockSize)*blockSize;
 const unit=2*batch*kvHeads*headDim*cacheBytes;
 const kvLogical=tokens*unit,kvAllocated=allocatedTokens*unit,kvMetadata=kvAllocated*cacheExtraPct/100,kv=kvAllocated+kvMetadata;
 const activations=activationGiB*2**30,engine=runtimeGiB*2**30;
 const subtotal=weights+kv+activations+engine,reserve=subtotal*overhead/100,total=subtotal+reserve;
 if(!Number.isFinite(total)||total>Number.MAX_SAFE_INTEGER)throw Error('Overflow');
 return {payload,metadata,weights,kvLogical,kvAllocated,kvMetadata,kv,activations,engine,reserve,runtime:activations+engine+reserve,total,gib:total/2**30,gb:total/1e9,headroomGiB:gpuGiB?gpuGiB-total/2**30:null,attention:kvHeads===queryHeads?'MHA':kvHeads===1?'MQA':'GQA'};
}

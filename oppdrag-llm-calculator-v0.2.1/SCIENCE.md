# Scientific methodology / Méthodologie scientifique

Version 0.2.0 — analytical estimate, not an experimentally validated predictor.

## Equations and assumptions

- Weight payload (bytes): `(Nq*bq + Nu*bu)/8`. Nq and Nu are rounded parameter counts. Metadata: `ceil(Nq/groupSize)*(scaleBytes+zeroBytes)`. This is a global grouping approximation; actual tensor boundaries, packing, alignment and mixed precision differ. GPTQ and AWQ motivate the distinction; this is not an exact implementation of either format. For full precision set metadata costs and unquantized percentage to zero.
- Standard decoder KV cache: `2*B*Hkv*d*bytes * sum(T_l)` (factor 2 for K and V). GQA [1] motivates independent query and KV head counts. For local-window layers, `T_l=min(T,W)` only if the engine actually evicts old tokens. Other layers use T. Context includes prompt AND generated tokens. All concurrent sequences are assumed equal in length.
- Paged allocation: replace each T_l with `ceil(T_l/blockSize)*blockSize`. Inspired by [2]; excludes prefix sharing, allocator pools, block tables and speculative decoding. Cache metadata is a user-selected percentage of allocated payload. Low-bit KV is a generic storage scenario, not a KIVI implementation [5].
- Peak planning estimate: weights + allocated KV including metadata + user-entered activations + user-entered engine buffers; multiply this sum by `(1+reserve/100)`. The default 0.5 GiB each and 15% reserve are illustrative engineering assumptions, not values extracted from papers. FlashAttention [6] motivates separating transient memory from persistent cache; it does not justify a universal activation constant.
- GB=10^9 bytes; GiB=2^30 bytes. Capacity comparison uses user-supplied available GiB, not total advertised GPU memory. Positive headroom does not guarantee successful inference.

## Scope and limitations
Single GPU, dense decoder with conventional K/V tensors, homogeneous sequence lengths and head dimensions. No MLA, hybrid SSM, cross-attention, multimodal encoders, offloading or distributed inference. No throughput/latency prediction. MoE, tensor-parallel replication, GGUF-specific formats and quantization residual buffers require separate models. No actual GPU measurements yet.

## References (peer-reviewed conference work; links include preprint versions)
1. Ainslie et al. GQA. EMNLP 2023. https://aclanthology.org/2023.emnlp-main.298/
2. Kwon et al. Efficient Memory Management for Large Language Model Serving with PagedAttention. SOSP 2023. https://arxiv.org/abs/2309.06180
3. Frantar et al. GPTQ. ICLR 2023. https://arxiv.org/abs/2210.17323
4. Lin et al. AWQ. MLSys 2024. https://arxiv.org/abs/2306.00978
5. Liu et al. KIVI. ICML 2024. https://proceedings.mlr.press/v235/liu24bz.html
6. Dao et al. FlashAttention. NeurIPS 2022. https://arxiv.org/abs/2205.14135

## Proposed empirical validation (not executed)
Freeze model revision, weight format, GPU, driver and engine versions. Sweep context (2k, 8k, 32k), batch (1, 2, 4), precision, and engine. Record idle baseline, post-load memory, prefill peak, decode peak, allocated/reserved memory and NVML device peak. Repeat three times after warmup; report median and range, MAE (GiB), signed bias and relative absolute error. Record OOM separately; calibrate runtime assumptions on one subset and evaluate on held-out configurations. Do not equate allocator-reserved and tensor-allocated memory.

# Calculator interface reference

Applies to the v0.2.1 interface. Open the GitHub Pages application or serve the repository with `python -m http.server 8000`. No account is needed. See [scientific methodology](../SCIENCE.md).

## Inputs

All values are numeric. Parameters are in billions; memory allowances are in GiB (2^30 bytes).

| Field | Meaning and constraints |
|---|---|
| parameters | Model parameter count in billions; positive |
| bits | Quantized weight bits: 2, 3, 4, 5, 6, 8, 16, 32 |
| layers | Number of layers; positive safe integer |
| kvHeads, queryHeads | Positive safe integers; queryHeads must be divisible by kvHeads |
| headDim | Head dimension; positive safe integer |
| context | Total prompt and generated tokens per sequence; positive safe integer |
| batch | Concurrent sequences; positive safe integer |
| cacheBytes | Bytes per KV element: 0.25, 0.5, 1, 2, 4 |
| unquantizedPct | Percentage of unquantized weights, 0–100 |
| unquantizedBits | 8, 16 or 32 |
| groupSize | Quantization group size; positive safe integer |
| scaleBytes, zeroBytes | Metadata bytes per group, nonnegative |
| blockSize | KV allocation block size in tokens; positive safe integer |
| window | Local attention window in tokens, nonnegative safe integer |
| windowLayers | Number of local-window layers, integer from zero to layers; positive window required if nonzero |
| cacheExtraPct | Additional KV metadata percentage, nonnegative |
| activationGiB, runtimeGiB | User-estimated activation and runtime allowances, nonnegative |
| gpuGiB | Available device memory in GiB; zero means unknown |
| overhead | Additional reserve percentage, nonnegative |

The browser may impose stricter input increments. Unsupported or nonfinite values and overflow are rejected.

## Outputs

The screen reports total estimated memory in GiB and GB (10^9 bytes), component breakdown, attention type (MHA/GQA/MQA), illustrative capacity tier and headroom if available. A positive headroom is not a guarantee of successful inference.

JSON export downloads `oppdrag-llm-estimate.json` with keys `inputs` (numeric fields above), `results` and `version` (0.2.1). Result keys:

- payload, metadata, weights: weight payload, group metadata and their sum in bytes.
- kvLogical, kvAllocated, kvMetadata, kv: logical cache, allocated cache before metadata, cache metadata and total cache in bytes.
- activations, engine, reserve, runtime, total: activation allowance, engine allowance, reserve, sum of the three allowances, and overall estimate in bytes.
- gib, gb: total in binary and decimal gigabytes.
- headroomGiB: available memory minus estimate, or null when unknown.
- attention: MHA, GQA or MQA.

Invalid inputs clear the current estimate, show an error and disable export. Reset restores initial input values. Language switch changes labels, not calculation. The exported estimates are analytical and not empirically validated. No backend API is provided.

## JavaScript interface

The exported function `calculate(options)` in src/calculator.mjs accepts the numeric options above and returns the results object. It throws Error for invalid or unsupported configurations and overflow. See source for optional parameter defaults and tests for examples.

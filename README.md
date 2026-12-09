# Oppdrag LLM Calculator

[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/17866/badge)](https://www.bestpractices.dev/projects/17866)

OpenSSF Best Practices Passing badge achieved on 2026-12-09 through project self-assessment. This badge is not an independent security audit or a guarantee of vulnerability-free software.

<p align="center"><a href="https://foroppdrag.github.io/oppdrag-llm-calculator/"><img src="https://raw.githubusercontent.com/ForOppdrag/ForOppdrag/main/assets/llm.svg" width="100%" alt="Oppdrag LLM Calculator"></a></p>

<p align="center"><a href="https://foroppdrag.github.io/oppdrag-llm-calculator/"><img src="https://img.shields.io/badge/Launch-LLM_Calculator-C16A3E?style=for-the-badge" alt="Launch LLM Calculator"></a></p>

<p align="center"><a href="SCIENCE.md">Scientific methodology</a> · <a href="LICENSE">License</a> · <a href="https://github.com/ForOppdrag/oppdrag-llm-calculator/actions">CI status</a> · <a href="https://github.com/ForOppdrag">Oppdrag Open Source Lab</a></p>

Free, dependency-free GPU memory estimator for local LLM inference. Built by [Oppdrag.tech](https://oppdrag.tech/). French and English interface; no telemetry or backend.

## Run locally
Requires Python 3 to serve static files (or any static HTTP server).

```sh
python -m http.server 8000
```
Open http://localhost:8000. For development checks, use Node 22, run `npm ci --ignore-scripts`, then `npm test` and `npm run lint`. Browser tests: `npx --no-install playwright install chromium` then `npm run test:browser`. npm packages are development-only; the browser application remains dependency-free.

## Feedback and contributions
Report non-security bugs and feature requests through [GitHub Issues](https://github.com/ForOppdrag/oppdrag-llm-calculator/issues). See [contribution requirements](CONTRIBUTING.md), [security reporting](SECURITY.md), [interface reference](docs/INTERFACE.md) and [changelog](CHANGELOG.md). English and French contributions are welcome.

## Method
See [scientific methodology](SCIENCE.md). The analytical engine includes mixed-precision weights, group metadata, logical and paged KV storage, local-window layers, user-specified activation and runtime allowances, and a reserve. GB = 10^9 bytes; GiB = 2^30 bytes. Capacity tiers are illustrative, not hardware compatibility recommendations. Default architecture is illustrative. MLA, hybrid architectures, tensor parallelism and CPU offload are outside scope. Validate against measured peak memory before purchasing hardware. No training estimate.

## Roadmap
- Verified architecture presets and references
- Measured benchmarks across inference engines
- Multi-GPU and offload modeling
- Separate indexable FR/EN pages and website integration

## License
Apache-2.0; see [LICENSE](LICENSE).

## Scientific Edition v0.2.0
See [scientific methodology and references](SCIENCE.md). Extended mixed-precision weights, group metadata, GQA/MQA, paged KV, local-window layers, separate runtime assumptions and available-GPU headroom. No empirical validation yet. Defaults are illustrative. Run `node --test tests/*.test.mjs`.

## v0.2.1 interface
Brand palette from https://github.com/ForOppdrag/oppdrag-brand-assets (README). Local CSS tokens; text-only wordmark, no proprietary logo bundled. Responsive grouped inputs, memory distribution, reset and JSON export. Scientific engine unchanged from v0.2.0. No external fonts or network calls required for calculation.

## Governance and assurance

[Governance](GOVERNANCE.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Threat model and assurance case](docs/quality/THREAT-MODEL.md) · [Assessment gaps](docs/quality/SILVER-BASELINE-GAPS.md).

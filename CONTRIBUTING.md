# Contributing

Use [GitHub Issues](https://github.com/ForOppdrag/oppdrag-llm-calculator/issues) for bugs and feature proposals. English and French are welcome. For security issues follow SECURITY.md instead.

Fork the repository, create a focused branch, and open a pull request against main. Describe the change, rationale, and test results. Keep the calculator dependency-free unless a dependency is justified; preserve the bilingual interface and Apache-2.0 license.

Run `node --test` with Node.js 22. For UI changes serve the project with `python -m http.server 8000` and check both languages. Every major new feature must include automated regression tests; changes to numerical assumptions must update SCIENCE.md and explain units and limitations. Address analysis warnings before release. Do not commit credentials or personal data. Maintainer review and successful tests are expected before merge.

Browser changes require browser regression tests in `browser/`. Run `npm install --no-save --package-lock=false --ignore-scripts @playwright/test@1.58.2`, `npx --no-install playwright install chromium`, then `npx --no-install playwright test`. See [release policy](docs/RELEASING.md).

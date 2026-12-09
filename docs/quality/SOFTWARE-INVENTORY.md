# Software inventory

Scope: browser application source in the repository, not a generated SBOM of the hosting infrastructure.

| Component | Role | Dependency |
|---|---|---|
| index.html | Application entry | Browser HTML |
| src/calculator.mjs | Numerical engine | Native JavaScript |
| src/ui.mjs | User interface | Local calculator module and browser APIs |
| src/style.css | Styling | Browser CSS |
| Node.js 22 | Test runner | Development only |
| Python 3 | Optional local HTTP server | Development only |
| actions/checkout | CI | Pinned commit |
| actions/setup-node | CI | Pinned commit |
| ossf/scorecard-action | Security assessment | Pinned commit |

No third-party runtime package manifest was observed. This inventory does not enumerate transitive CI tooling or browser components. A machine-readable release SBOM must be tied to the exact release artifact and separately verified; do not claim one exists based on this document.

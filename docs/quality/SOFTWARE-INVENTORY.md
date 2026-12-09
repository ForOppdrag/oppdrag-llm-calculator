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

## Automated release evidence

The OSRS Pages workflow generates two CycloneDX JSON inventories using npm sbom: runtime npm dependencies (none expected) and installed development packages. Optional platform-specific dependencies may be absent from the installed inventory; package-lock.json remains the cross-platform dependency resolution record. Each deployment evidence artifact includes the exact commit and SHA-256 manifest of the staged site files. First successful workflow execution is required before claiming that evidence exists. These inventories do not enumerate the browser, runner OS, GitHub Actions internals or hosting infrastructure. The runtime SBOM describes the npm root component and dependency scope; the SHA-256 manifest separately identifies the delivered HTML, CSS and JavaScript files. The verifier checks basic structure and scope, not full CycloneDX schema conformance.

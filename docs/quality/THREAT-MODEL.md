# Threat model and assurance case

Scope: static LLM memory calculator, its source, CI and Pages delivery. Method: STRIDE, qualitative assessment. Assets: correctness of estimates, source integrity, release integrity, availability and confidentiality of inputs. Actors: visitor, contributor, maintainer, compromised dependency or hosting account.

| STRIDE | Threat | Controls / evidence | Residual risk |
|---|---|---|---|
| Spoofing | False official site or maintainer | HTTPS official channels; repository links; protected main | Account compromise; MFA and recovery settings require administrative verification |
| Tampering | Invalid inputs or compromised build | Engine finite/range/integer validation; tests; pinned actions; npm lock; PR checks; SHA-256 manifest | Browser/hosting compromise; independent signatures not yet established |
| Repudiation | Untraceable publication | Git history, CI records, exact commit and file hashes | No independent signed release evidence yet |
| Information disclosure | Secrets in source or sensitive user inputs | Gitleaks; local calculation and export; no intended telemetry; private vulnerability reporting | Hosting access logs, browser extensions, user sharing exports |
| Denial of service | Extreme numerical inputs, CI outages | Numeric overflow rejection; finite inputs; fail-closed badge check; CI timeouts | External availability and browser resource limits |
| Elevation of privilege | Untrusted PR code accessing release credentials | Read-only PR workflows; publication job restricted to main; scoped Pages permissions | Maintainer compromise, workflow changes requiring review |

Assurance claim: the project reduces identified risks within its stated scope; it does not guarantee absence of vulnerabilities. Evidence: tests/calculator.test.mjs, tests/properties.test.mjs, browser tests, SECURITY.md, GitHub Actions, docs/quality/SOFTWARE-INVENTORY.md. Reassess on changes to interfaces, dependencies, permissions, distribution or data flows. Outstanding: independent review, whole-application coverage, signing, administrative settings evidence and recovery exercise. No independent audit claimed.

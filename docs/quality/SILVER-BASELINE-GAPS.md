# OpenSSF Silver, Gold and OSPS Baseline gap register

Source: https://github.com/ossf/best-practices-badge/blob/main/criteria/criteria.yml and https://github.com/ossf/best-practices-badge/blob/main/criteria/baseline_criteria.yml (Baseline source version 2026-08-28). This is a preliminary gap register, not a completed questionnaire.

| Area | Evidence / next action | Status |
|---|---|---|
| Passing prerequisite | project 17866, Passing confirmed | verified |
| Governance, conduct, roles, architecture, assurance case | new repository documentation | proposed; review after merge |
| Access continuity / bus factor | public reproducibility, no second authorized maintainer demonstrated | open |
| Signed releases | existing release not independently signed; establish offline signing and verification | open |
| Coverage | engine 100% lines, 97.37% branches; not whole-application statement coverage | open |
| Regression history | enumerate actual fixed bugs and regression tests over applicable period | open |
| Coding standards / CI / dependencies | ESLint, npm lock, Dependabot, browser tests, Gitleaks | evidence available; criterion-specific review needed |
| MFA / least privilege / protected branch | protected main reported by API; detailed rules and account settings require verification | partial |
| Baseline release license | ensure LICENSE included in published asset, not just repository | open |
| Gold two-person review / contributor diversity | no independent approval history established | open |
| Badge assessment | submit only verified criterion-specific evidence through authorized OpenSSF account | open |

Do not treat Scorecard, SBOM, property-based tests or this register as automatic evidence of every criterion. Baseline is a separate assessment; Gold depends on Silver. No badge beyond Passing is claimed.

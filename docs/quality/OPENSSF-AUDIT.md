# OpenSSF Passing readiness — preliminary assessment

Date: 2026-12-09. Reference: https://www.bestpractices.dev/en/criteria/0

This is a repository readiness review, not a badge award or completed self-assessment.

| Area | Evidence / status |
|---|---|
| Basics | Public Git repository, Apache-2.0 LICENSE, README and SCIENCE.md observed; contribution process proposed in this branch. Interface documentation needs review. |
| Change control | Git history available; README describes 0.2.0 and 0.2.1. Changelog proposed; release tags and release history not verified. |
| Reporting | Public issue mechanism and private contact route proposed; confirm issues enabled, secure reporting route and historical response performance. |
| Quality | Node 22 tests and CI workflow observed; execution results not yet verified. Test policy proposed. Lint and static analysis require verification or implementation. |
| Security | Calculator source reviewed at a preliminary level. Maintainer secure-development knowledge, credential exposure, known vulnerabilities, historical response times and applicable cryptography criteria require evidence. |
| Analysis | No verified static-analysis results yet. Dynamic analysis and remediation history need review. |

Do not assert Met or N/A until each official criterion has supporting evidence or a valid justification. Do not display a Passing badge until awarded by OpenSSF. Confirm the contact channel and response policy with the maintainer before merging. Existing scientific limitations must remain visible.

Next steps: verify release history and CI runs; implement lint/static analysis; document input/output interface; audit issues, vulnerabilities and dependencies; complete criterion-by-criterion questionnaire with maintainer verification.

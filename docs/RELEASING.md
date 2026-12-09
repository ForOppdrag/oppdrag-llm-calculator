# Release policy

Use unique semantic version tags (vMAJOR.MINOR.PATCH). Before publishing any major production release, run the full Node test suite, seeded randomized robustness tests, browser regression tests, ESLint, secret scanning and configured static security analysis on the proposed release commit. Review findings and resolve confirmed exploitable vulnerabilities of medium or higher severity in a timely manner before release; critical issues take priority. Do not publish a release with a known unresolved critical vulnerability. Record the test run URLs and any limitations.

Update CHANGELOG.md with a human-readable summary, user impact, migration instructions if necessary, and security fixes (including assigned CVEs when applicable). Publish the corresponding summary in GitHub Releases. Verify that the application and export version strings match the intended tag.

The latest stable release is the supported release; older releases are superseded by the latest stable release. Security reports are handled under SECURITY.md. This policy does not promise a fixed maintenance period or empirical GPU validation.

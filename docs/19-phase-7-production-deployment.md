# 19 — Phase 7 production deployment

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original résumé is withheld pending an approved replacement. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Date: **27 December 2026**. Initial production delivery is complete according to the owner's release confirmation. Post-launch refinements are prepared on `development`; **the changed version has not been committed, pushed, merged or deployed**.

## Production deployment and historical verification

Production URL: **https://berlin-jino38.github.io/**. Repository: **`Berlin-Jino38/Berlin-Jino38.github.io`**.

The site uses GitHub Pages at the user-site root, with GitHub Actions publishing the Next.js `output: 'export'` artifact from `out/`. There is no custom domain or repository base path. The workflow uses the `github-pages` environment, preserves `.nojekyll` and verifies the configured Pages destination. Repository-side protection settings should be checked before the next release; their current state was not independently inspected during this work.

The owner confirms the initial production deployment succeeded and **all ten manual production verification checks completed successfully**. This is historical, owner-reported evidence. The individual checklist, release run and deployment identifiers were not supplied with this request, so this report does not invent item-level results or claim a new live verification run.

Historical automated evidence remains in [17](17-phase-5-testing.md): **99 tests passed**, 33 per engine, with supported Ubuntu-host Firefox/WebKit acceptance, zero axe violations in ten states and zero dependency vulnerabilities. Lighthouse results and measured variance remain in [16](16-phase-4-optimization.md) and [17](17-phase-5-testing.md); they are not new measurements of the changed version.

The supplied release history also records an **intermittent WebKit test failure followed by a successful rerun**. The root cause remains **unconfirmed**. A successful rerun does not establish a fix or justify relaxing checks. These historical results are separate from the current test run below.

## Post-launch implementation

- Contact displays the existing résumé mobile number with +91 and a native `tel:` link. Profile data remains centralized. Existing typography, icon style, focus treatment and responsive layout are reused; the link has a descriptive accessible name and a minimum 44px target height.
- The résumé bytes are unchanged. Only the requested mobile number is reused; no other PDF content changes portfolio claims.
- The workflow removes the manual SHA and approval inputs while retaining every existing validation, audit, export, résumé-integrity and browser check, immutable action pins and bounded diagnostic retention.
- Public documentation removes machine-specific paths, internal approval narratives and identity-maintenance details, preserves useful requirements and technical evidence, and links historical reports to current status.

## Updated CI/CD and future deployment

| Event                                     | Behavior                                                     |
| ----------------------------------------- | ------------------------------------------------------------ |
| Push to development                       | Validation and tests; no deployment                          |
| Push to main in the production repository | Validation and tests, followed by deployment only on success |
| Pull request targeting either branch      | Validation and tests; no deployment                          |
| Input-free manual workflow run            | Validation and tests; no deployment                          |

The workflow builds once, tests `out/`, then uploads that exact Pages artifact. Deployment depends on successful validation and consumes the same run's artifact without checkout or rebuild. Failed, skipped or cancelled validation cannot deploy. Global permissions remain empty; validation has only `contents: read`, deployment only `pages: write` and `id-token: write`.

Main workflow runs are serialized without cancellation, and production deployment jobs share a non-cancelling concurrency group. Superseded development validation can be cancelled. Pending-run replacement can skip intermediate commits; do not rerun obsolete main releases. See [GitHub concurrency documentation](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) and [Pages artifact requirements](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

After review and publication approval, push development and confirm hosted validation, then promote the reviewed change to main. Pushing main activates automatic production deployment once checks pass. Confirm Pages uses GitHub Actions and the environment allows only main; reconcile any existing required-reviewer setting with the intended automatic behavior. Follow [09](09-deployment-guide.md), retain the source/run/artifact/deployment identity and repeat live checks after release. These steps were not executed for this update.

## Newly executed validation

Runtime: Node **24.24.0**, npm **11.21.3**; existing exact dependency versions and lock file retained. Detailed logs and diagnostics remain excluded from Git under `.cache/phase7/`. Supported-host testing uses the existing Playwright 1.66.1 Ubuntu 24.04 image pinned to digest `sha256:6e51ecafc37cbc4a35e851b5610767561f89e7f0de7d2e91032b74a24f854199`, with the pinned Node binary and previously locked Linux dependencies. Source/dependency mounts are read-only and container network access is disabled.

| Check                                                                                        | Current result                                                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm.cmd run lint`                                                                           | Passed; zero warnings                                                                                                                                                                                                                                   |
| `npm.cmd run format:check`                                                                   | Passed; final documentation formatting checked again after report completion                                                                                                                                                                            |
| `npm.cmd run build`                                                                          | Passed; static root, 404, robots and sitemap exported                                                                                                                                                                                                   |
| `npm.cmd audit --offline=false --audit-level=low --json`                                     | Passed; zero vulnerabilities                                                                                                                                                                                                                            |
| `node node_modules/@playwright/test/cli.js test --workers=2 --retries=0` on supported Ubuntu | **99/99 passed**, 33 each in Chromium, Firefox and WebKit, zero retries. `npm ls --all --offline` also passed for the reused locked Linux dependency tree.                                                                                              |
| Contact regression assertions in `tests/e2e/portfolio.spec.js`                               | Passed in all three engines: visible at all seven widths; matching +91 E.164 href, accessible name, visible focus, minimum 44px height, pointer and Enter activation, and no-JavaScript presence                                                        |
| Existing axe/static-export checks: `node .cache/phase7/accessibility.mjs`                    | Passed: axe 4.14.1, zero violations in ten states across seven widths; 68 files served byte-identically; 200% text at 320px has no overflow/clipping; missing routes return 404                                                                         |
| `actionlint.exe -oneline .github/workflows/deploy.yml`; local workflow checks                | Passed: actionlint 1.7.12; ten Bash blocks and ten event/status scenarios; actual export/security/hash guards; all existing validation steps, action pins and permissions preserved                                                                     |
| Modified-file privacy/security, documentation links and complete diff                        | Passed; no findings. Existing measurement tables and artifact fingerprints retained; 22 Markdown files and 154 local links checked. Résumé bytes/hash unchanged; other profile fields and dependencies unchanged. No staged files or unrelated changes. |

The first current full run finished **95 passed / 4 failed**. Three failures came from the new test expecting keyboard-only focus styling immediately after pointer input. The assertion was corrected to use Tab/Shift+Tab and require actual keyboard focus; product styling was unchanged. The fourth failure was WebKit mobile-menu state after desktop/mobile resizing. The subsequent full confirmation run passed **99/99 with zero retries**. Both runs and their diagnostics are retained; the WebKit root cause remains **unconfirmed**, and no menu implementation or retry policy was changed. Intermediate cache-transfer attempts stopped before testing; the final run reused the verified read-only Linux dependency installation with a native copy of the source and export.

Telephone activation is checked without launching an external calling application. An actual call on a telephone-capable device remains a release check. The updated workflow still requires its first hosted run; local validation does not execute GitHub's expression engine, OIDC, environment rules or Pages APIs.

## Changed files

| Files                                                                                                                                                                                                                                               | Change                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `.github/workflows/deploy.yml`                                                                                                                                                                                                                      | Automatic main deployment and safe concurrency                                               |
| `src/data/profile.js`, `src/components/sections/Contact.js`, `src/components/ui/Icon.js`, `src/app/globals.css`                                                                                                                                     | Centralized phone data, native contact link, icon and target sizing                          |
| `tests/e2e/portfolio.spec.js`                                                                                                                                                                                                                       | Contact visibility, href/name, target size, focus and pointer/keyboard activation assertions |
| `README.md`, `AGENTS.md`                                                                                                                                                                                                                            | Current project status, concise agent instructions and public documentation cleanup          |
| `docs/01-project-overview.md`, `docs/02-functional-requirements.md`, `docs/03-non-functional-requirements.md`, `docs/04-content-specification.md`                                                                                                   | Current requirements, status and contact privacy exception                                   |
| `docs/06-technical-architecture.md`, `docs/07-development-standards.md`, `docs/08-testing-strategy.md`, `docs/09-deployment-guide.md`, `docs/10-maintenance-guide.md`, `docs/11-implementation-plan.md`                                             | Current architecture/release policy and consistency                                          |
| `docs/12-reference-audit.md`, `docs/13-phase-2-initialization.md`, `docs/14-phase-3-implementation.md`, `docs/15-phase-3-refinements.md`, `docs/16-phase-4-optimization.md`, `docs/17-phase-5-testing.md`, `docs/18-phase-6-release-preparation.md` | Public-safe historical evidence and current-status links                                     |
| `docs/19-phase-7-production-deployment.md` (new)                                                                                                                                                                                                    | Final deployment and post-launch report                                                      |

## Privacy and security review

The designated contact number and unchanged public résumé are the only personal-number publication exceptions. The number is not copied into this report or structured data. No new dependency, runtime service, tracking, credential or confidential project information is introduced.

Documentation is sanitized in place. No report is moved or deleted, and no Git history, reflog or private recovery backup is modified. Keep detailed operational/audit reports in access-controlled storage outside the repository, with only sanitized summaries in public documentation. Any future archival move or deletion should be reviewed separately. Cleaning current files does not remove earlier public revisions from Git history.

## Final status and maintenance

The subsequent [WebKit intermittency investigation](20-webkit-intermittency-investigation.md) records fresh targeted testing and distinguishes confirmed observations from unresolved root-cause hypotheses.

The initial portfolio is reported deployed and manually verified. Local implementation and validation are complete. This update remains local pending review, publication and hosted/live verification. Preserve existing Windows engine limitations and do not interpret automated accessibility results as full WCAG or PDF conformance.

For maintenance, use the pinned runtime and `npm ci`; review dependency advisories and action pins in dedicated updates. Keep contact data centralized. The original résumé is now withheld; a reviewed replacement requires matching availability, test and workflow changes before downloads are re-enabled. Retain failed WebKit traces and compare failures before drawing a root-cause conclusion. Recheck responsive content, keyboard navigation, downloads, production metadata and sharing after each release. Roll back through a reviewed revert and the normal validated main release process; preserve history.

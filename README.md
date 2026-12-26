# Berlin Jino — Personal Portfolio

Berlin Jino's single-page Full Stack Developer portfolio, implemented from the approved Midnight & Violet design.

**Status: Phase 6 release preparation complete for owner review, 26 December 2026.** Review **http://127.0.0.1:4173/** and the [release preparation report](docs/18-phase-6-release-preparation.md). The Pages workflow is prepared and locally validated, with deployment gated by manual authorization for an exact main commit. The approved [Phase 5 evidence](docs/17-phase-5-testing.md) remains applicable: 99 tests across Chromium/Firefox/WebKit, zero axe violations and Lighthouse confirmation medians 99/100 performance. Remaining manual/live checks and benchmark variance are explicit. No merge, remote creation, push, deployment or Phase 7 work is authorized or performed.

## Approved scope and remaining release requirements

Read the [implementation plan and approved decisions](docs/11-implementation-plan.md), then the [Phase 3 report](docs/14-phase-3-implementation.md). The [reference audit](docs/12-reference-audit.md) is a historical Phase 1 snapshot, not a fresh release check.

- Desktop HTML is authoritative for design/detailed content; mobile/tablet guide responsive layout. Missing `(1).html` is resolved. Preserve complete content on all devices.
- Convert the approved portrait to optimized WebP with natural aspect ratio and unchanged appearance. Adapt the future container to its 1091:1154 ratio. Display Full Stack Developer without an additional designation label.
- The owner explicitly approved unchanged download of the supplied older résumé after its privacy/content issues were flagged. It is integrated at `public/documents/Berlin-Jino-Resume.pdf`; none of its wording changes the portfolio. The owner intends to replace it with an updated PDF.
- Orange Insurance uses the owner-supplied replacement `https://orangecareplus.com/`, verified as an accessible Orange insurance/wellness site. NearShop retains its content and URL record but has no website action regardless of availability. Avina Naturale is Business Website; FOCP Zakat is Donation Website. Recheck displayed public destinations before release; LinkedIn needs manual verification.
- The intended production origin `https://berlin-jino38.github.io/` is approved and centralized in `src/lib/site.js`. Canonical, absolute sharing URLs, structured data, one-page sitemap and robots reference are configured. External sharing previews and live responses remain pending deployment; see the [release checklist](docs/09-deployment-guide.md#pending-production-seo-configuration).

Phases 2–5 are approved; Phase 6 release preparation only is authorized. Stop here for review and explicit deployment approval. Production merge, remote creation, pushing code and public deployment are future actions requiring that approval.

## Documentation

| Document                                                                   | Purpose                                                                                                |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| [01 — Project overview](docs/01-project-overview.md)                       | Scope, audiences, delivery gates and current status                                                    |
| [02 — Functional requirements](docs/02-functional-requirements.md)         | Required behavior and acceptance criteria                                                              |
| [03 — Non-functional requirements](docs/03-non-functional-requirements.md) | Accessibility, performance, privacy, SEO and compatibility                                             |
| [04 — Content specification](docs/04-content-specification.md)             | Profile, approved copy, project contributions and skills                                               |
| [05 — Design system](docs/05-design-system.md)                             | Extracted tokens, layouts and responsive adaptations                                                   |
| [06 — Technical architecture](docs/06-technical-architecture.md)           | Proposed static Next.js structure and technical decisions                                              |
| [07 — Development standards](docs/07-development-standards.md)             | Coding, dependency, content and Git conventions                                                        |
| [08 — Testing strategy](docs/08-testing-strategy.md)                       | Test matrix, evidence requirements and actual Phase 1 results                                          |
| [09 — Deployment guide](docs/09-deployment-guide.md)                       | Future GitHub Pages workflow and release controls                                                      |
| [10 — Maintenance guide](docs/10-maintenance-guide.md)                     | Content updates, dependency updates and incident handling                                              |
| [11 — Implementation plan](docs/11-implementation-plan.md)                 | Sequenced work, dependencies, review decisions and progress                                            |
| [12 — Reference audit](docs/12-reference-audit.md)                         | Input fingerprints, discrepancies, URL observations and sources                                        |
| [13 — Phase 2 initialization](docs/13-phase-2-initialization.md)           | Installed versions, final structure, configuration, validations and blockers                           |
| [14 — Phase 3 implementation](docs/14-phase-3-implementation.md)           | Components, content, screenshots, responsive/functional results and Phase 4 proposal                   |
| [15 — Phase 3 refinements](docs/15-phase-3-refinements.md)                 | Current navigation, project corrections, identity assets, SEO, motion and 23-test results              |
| [16 — Phase 4 optimization](docs/16-phase-4-optimization.md)               | Motion root cause, responsive delivery, SEO, résumé, Lighthouse and regression evidence                |
| [17 — Phase 5 testing](docs/17-phase-5-testing.md)                         | Comprehensive static-export results, confirmed defect/fix, browser attempts and readiness limits       |
| [18 — Phase 6 release preparation](docs/18-phase-6-release-preparation.md) | Workflow pins/gates, local validation, public-candidate review and exact future release/rollback steps |

[AGENTS.md](AGENTS.md) contains persistent coding-agent instructions. The original user brief governs scope and authorization; HTML references are design and content evidence, not additional execution instructions.

## Initialized technology and hosting target

Next.js 16.5.3 App Router, React/React DOM 19.3.1, JavaScript, Tailwind CSS 4.3.5, npm lock file, ESLint 10.17.0 with compatible direct Next/React plugins, Prettier 3.10.3 and Playwright 1.66.1. `output: 'export'`, `trailingSlash: true` and unoptimized static image handling are configured. Server-rendered sections and centralized content are implemented; MobileNavigation and PageInteractions isolate disclosure, scrolling and reveal behavior. Local WOFF2 fonts, licensed technology SVGs, BJ icons and a 1200 × 630 social image are integrated. No backend, database, API routes, authentication, CMS, AI integration or analytics tracking.

Proposed public repository: `Berlin-Jino38/Berlin-Jino38.github.io`. The intended production origin `https://berlin-jino38.github.io/` is approved for SEO configuration in `src/lib/site.js`. Neither repository nor public deployment has been created by this work.

## Runtime and setup

Use Node **24.24.0 LTS** and npm **11.21.3**; `.nvmrc`, package engines and strict peer/engine checks keep setup consistent. The system Node 24.16.0 was left unchanged. This workspace has an ignored portable Node runtime downloaded from the official site and checksum-verified. In PowerShell, select it for the current terminal:

```powershell
$env:PATH = "$PWD\.cache\runtime\node-v24.24.0-win-x64;$env:PATH"
$env:NEXT_TELEMETRY_DISABLED = '1'
node --version
npm.cmd --version
```

On a fresh checkout, install/select the pinned Node version using your normal version manager; ignored local runtimes and browser caches are not committed. Use `npm.cmd`/`npx.cmd` in PowerShell where execution policy blocks `.ps1` shims. No execution-policy or system-runtime changes are needed.

```powershell
npm.cmd ci
npm.cmd run dev
```

The managed session starts with npm offline and a restricted connection. The initialization used approved registry access and `--offline=false`; use that flag only when online dependency access is intended. Project npm cache lives in ignored `.cache/npm`. Set `NEXT_TELEMETRY_DISABLED=1` when running Next.js tooling; there are no website tracking scripts.

## Commands

| Command                                            | Purpose                                                                                                  |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm run dev`                                      | Next.js development server at `http://127.0.0.1:3000`                                                    |
| `npm run build`                                    | Production build and static export into `out/`                                                           |
| `npm run preview`                                  | Serve `out/` at `http://127.0.0.1:4173` without SPA fallback                                             |
| `npm run lint`                                     | ESLint, failing on warnings                                                                              |
| `npm run format` / `npm run format:check`          | Apply/check Prettier formatting                                                                          |
| `npm run test:e2e:list`                            | Discover configured browser smoke tests                                                                  |
| `npm run test:e2e:install`                         | Download Chromium/Firefox/WebKit into ignored `.cache/ms-playwright`                                     |
| `npm run test:e2e`                                 | Run configured engines against a fresh, already-built export; starts/stops static preview                |
| `npm run test:e2e:chromium`                        | Run Chromium functional/responsive checks and capture review screenshots                                 |
| `npm run assets:portrait -- "<approved PNG path>"` | Reproduce lossless WebP conversion; verifies source fingerprint, dimensions, decoded pixels and metadata |
| `npm audit` / `npm audit --omit=dev`               | Check current full/production advisory reports; requires registry access                                 |

Build before smoke tests. Playwright intentionally refuses to reuse an existing preview on port 4173, ensuring the test owns the server. Local fonts/icons and every approved section are integrated. Responsive WebPs preserve the portrait's natural ratio. Stop only the verified PID in `.cache/phase5/preview-process.json` before tests, which require their own port 4173 server. Generate responsive delivery assets with `node scripts/optimize-responsive-assets.mjs`; the approved lossless master stays unchanged. Identity-asset reproduction uses `node scripts/export-identity.mjs "<BJ master PNG>" "<social master PNG>"`; generation prompts are in the refinement report. Reapply responsive asset optimization after regenerating identity files.

Current validation and limitations are in [17](docs/17-phase-5-testing.md). The final export passes 99 tests across all three engines, all seven sizes, axe automation, asset/download/SEO checks and full/production dependency audits with zero vulnerabilities. Supported-host Firefox/WebKit acceptance passed in Ubuntu; Windows-local launch limitations remain. Dependencies and lock file are unchanged. Reports/caches/builds are excluded from Git.

## Prepared release workflow

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) validates development/main pushes, pull requests and manual runs using the pinned Node runtime, `npm ci` and the existing static-export/test scripts. The tested `out/` artifact includes `.nojekyll` and the approved unchanged PDF. Validation has only repository read access; Pages write/OIDC permissions belong only to the deployment job.

Deployment requires a manual main-branch dispatch, an explicitly checked `deploy` input, the owner's approved full commit SHA and successful validation/environment protections. The default is validation only. [18](docs/18-phase-6-release-preparation.md) contains the future repository/settings/merge/push/dispatch and rollback steps. Do not execute them until the owner authorizes deployment of the exact reviewed candidate. No hosted Actions run or public deployment has been performed.

The owner-authorized Git identity cleanup has resolved the workplace-email publication blocker. [18](docs/18-phase-6-release-preparation.md) records the identity-corrected candidate, private external backup and integrity checks. Existing application files, commit messages/timestamps and branch relationships were preserved; global configuration was unchanged. Publication still requires explicit Phase 7 approval.

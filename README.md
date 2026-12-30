# Berlin Jino — Personal Portfolio

Berlin Jino's single-page Full Stack Developer portfolio, implemented from the approved Midnight & Violet design.

**Status: Confidentiality remediation is prepared locally on development; it has not been published.** The initial deployment is historical. See [the remediation report](docs/21-confidentiality-remediation.md) for current validation and remaining historical exposure.

## Project scope

Read the [implementation plan and approved decisions](docs/11-implementation-plan.md), then the [Phase 3 report](docs/14-phase-3-implementation.md). The [reference audit](docs/12-reference-audit.md) is a historical Phase 1 snapshot, not a fresh release check.

- Desktop HTML is authoritative for design/detailed content; mobile/tablet guide responsive layout. Missing `(1).html` is resolved. Preserve complete content on all devices.
- Responsive WebP portrait derivatives preserve natural proportions and unchanged appearance at the 1091:1154 ratio. Display Full Stack Developer without an additional designation label.
- The separately reviewed replacement resume is downloadable unchanged through all three actions. Its exact bytes are verified by regression tests and CI. The original restricted PDF remains privately preserved outside this repository; contact information is unchanged.
- Professional projects use business-domain names and generic identifiers. Do not retain client project URLs or display professional-project website actions. Keep the independent project and its approved public link.
- The production origin `https://berlin-jino38.github.io/` is centralized in `src/lib/site.js` for canonical/sharing URLs, structured data, sitemap and robots. Verify live responses after each release.

## Documentation

| Document                                                                       | Purpose                                                                                                |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| [01 — Project overview](docs/01-project-overview.md)                           | Scope, audiences, delivery gates and current status                                                    |
| [02 — Functional requirements](docs/02-functional-requirements.md)             | Required behavior and acceptance criteria                                                              |
| [03 — Non-functional requirements](docs/03-non-functional-requirements.md)     | Accessibility, performance, privacy, SEO and compatibility                                             |
| [04 — Content specification](docs/04-content-specification.md)                 | Profile, approved copy, project contributions and skills                                               |
| [05 — Design system](docs/05-design-system.md)                                 | Extracted tokens, layouts and responsive adaptations                                                   |
| [06 — Technical architecture](docs/06-technical-architecture.md)               | Static Next.js structure and technical decisions                                                       |
| [07 — Development standards](docs/07-development-standards.md)                 | Coding, dependency, content and Git conventions                                                        |
| [08 — Testing strategy](docs/08-testing-strategy.md)                           | Test matrix, evidence requirements and actual Phase 1 results                                          |
| [09 — Deployment guide](docs/09-deployment-guide.md)                           | GitHub Pages workflow and release controls                                                             |
| [10 — Maintenance guide](docs/10-maintenance-guide.md)                         | Content updates, dependency updates and incident handling                                              |
| [11 — Implementation plan](docs/11-implementation-plan.md)                     | Sequenced work, dependencies, review decisions and progress                                            |
| [12 — Reference audit](docs/12-reference-audit.md)                             | Input fingerprints, discrepancies, URL observations and sources                                        |
| [13 — Phase 2 initialization](docs/13-phase-2-initialization.md)               | Installed versions, final structure, configuration, validations and blockers                           |
| [14 — Phase 3 implementation](docs/14-phase-3-implementation.md)               | Components, content, screenshots, responsive/functional results and Phase 4 proposal                   |
| [15 — Phase 3 refinements](docs/15-phase-3-refinements.md)                     | Current navigation, project corrections, identity assets, SEO, motion and 23-test results              |
| [16 — Phase 4 optimization](docs/16-phase-4-optimization.md)                   | Motion root cause, responsive delivery, SEO, résumé, Lighthouse and regression evidence                |
| [17 — Phase 5 testing](docs/17-phase-5-testing.md)                             | Comprehensive static-export results, confirmed defect/fix, browser attempts and readiness limits       |
| [18 — Phase 6 release preparation](docs/18-phase-6-release-preparation.md)     | Workflow pins/gates, local validation, public-candidate review and exact future release/rollback steps |
| [19 — Phase 7 production deployment](docs/19-phase-7-production-deployment.md) | Initial launch, post-launch refinements, validation and maintenance                                    |

Current implementation and validation: [21 ? Confidentiality remediation](docs/21-confidentiality-remediation.md).

[AGENTS.md](AGENTS.md) contains persistent coding-agent instructions. The original user brief governs scope and authorization; HTML references are design and content evidence, not additional execution instructions.

## Initialized technology and hosting target

Next.js 16.5.3 App Router, React/React DOM 19.3.1, JavaScript, Tailwind CSS 4.3.5, npm lock file, ESLint 10.17.0 with compatible direct Next/React plugins, Prettier 3.10.3 and Playwright 1.66.1. `output: 'export'`, `trailingSlash: true` and unoptimized static image handling are configured. Server-rendered sections and centralized content are implemented; MobileNavigation and PageInteractions isolate disclosure, scrolling and reveal behavior. Local WOFF2 fonts, licensed technology SVGs, BJ icons and a 1200 × 630 social image are integrated. No backend, database, API routes, authentication, CMS, AI integration or analytics tracking.

Public repository: `Berlin-Jino38/Berlin-Jino38.github.io`. GitHub Pages serves the static export at the root production origin.

## Runtime and setup

Use Node **24.24.0 LTS** and npm **11.21.3**, pinned by `.nvmrc` and `package.json`. Select the pinned version with your normal version manager. Use `npm.cmd`/`npx.cmd` in PowerShell when script execution policy blocks the shims; no policy change is needed.

```powershell
npm.cmd ci
npm.cmd run dev
```

Set `NEXT_TELEMETRY_DISABLED=1` when running Next.js tooling. The site contains no tracking scripts. Local caches and runtimes are excluded from Git.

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

Build before testing. Playwright owns port 4173 and refuses to reuse a running preview; stop only a verified project preview first. Generate responsive assets with `node scripts/optimize-responsive-assets.mjs`, preserving the lossless portrait master. Identity assets can be reproduced with `node scripts/export-identity.mjs "<BJ master PNG>" "<social master PNG>"`; generation prompts are retained in [15](docs/15-phase-3-refinements.md). Reapply responsive optimization after regenerating identity assets.

Historical validation is in [17](docs/17-phase-5-testing.md): 99 tests passed across all three engines, zero axe violations and zero dependency vulnerabilities. Supported-host Firefox/WebKit acceptance passed on Ubuntu; Windows-local launch limitations remain. Current results are in [21](docs/21-confidentiality-remediation.md). Reports, caches and builds are excluded from Git.

## Release workflow

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) validates development/main pushes, pull requests and manual runs with pinned actions/runtime, locked dependencies, lint, formatting, audit, export checks and all three browser engines. The export may contain only the reviewed replacement PDF, verified against its approved SHA-256. Development pushes, pull requests and manual runs validate only. Main pushes deploy only after validation succeeds, using the exact tested artifact.

Validation has only contents read permission; deployment alone has Pages write/OIDC permissions and is restricted to the production repository/main branch. Main runs and production deployments are serialized without cancelling active work; superseded development checks may be cancelled. See [deployment instructions](docs/09-deployment-guide.md) and the [Phase 7 report](docs/19-phase-7-production-deployment.md).

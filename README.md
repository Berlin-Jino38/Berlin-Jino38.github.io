# Berlin Jino — Personal Portfolio

Berlin Jino's single-page Full Stack Developer portfolio, implemented from the approved Midnight & Violet design.

**Status: Phase 3 UI refinements and SEO foundation complete, 26 December 2026.** Review the static portfolio at **http://127.0.0.1:4173/** and the [refinement report](docs/15-phase-3-refinements.md) for corrections, SEO decisions, screenshots and actual results. Chromium passed all 23 tests across seven widths. Firefox/WebKit remain outstanding. Phase 4, remote creation, pushes and deployment require explicit approval; no Lighthouse/WCAG conformance claim is made.

## Approved scope and remaining release requirements

Read the [implementation plan and approved decisions](docs/11-implementation-plan.md), then the [Phase 3 report](docs/14-phase-3-implementation.md). The [reference audit](docs/12-reference-audit.md) is a historical Phase 1 snapshot, not a fresh release check.

- Desktop HTML is authoritative for design/detailed content; mobile/tablet guide responsive layout. Missing `(1).html` is resolved. Preserve complete content on all devices.
- Convert the approved portrait to optimized WebP with natural aspect ratio and unchanged appearance. Adapt the future container to its 1091:1154 ratio. Display Full Stack Developer without an additional designation label.
- No résumé has been explicitly supplied and approved for publication. Its absence blocks release. No candidate PDF has been selected, copied or reviewed, and no download link exists.
- Orange Insurance uses the owner-supplied replacement `https://orangecareplus.com/`, verified as an accessible Orange insurance/wellness site. NearShop retains its content and URL record but has no website action regardless of availability. Avina Naturale is Business Website; FOCP Zakat is Donation Website. Recheck displayed public destinations before release; LinkedIn needs manual verification.
- Production SEO origin remains unset until deployment approval. Canonical, absolute sharing URLs, URL-dependent structured data, sitemap and the robots sitemap reference are release tasks; no localhost or placeholder origin is emitted. See the [release checklist](docs/09-deployment-guide.md#pending-production-seo-configuration).

Phase 2 was approved, and Phase 3 was explicitly authorized and completed. Stop for review and explicit Phase 4 approval. Remote repository creation, pushing code and public deployment each require separate explicit authorization.

## Documentation

| Document                                                                   | Purpose                                                                                   |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [01 — Project overview](docs/01-project-overview.md)                       | Scope, audiences, delivery gates and current status                                       |
| [02 — Functional requirements](docs/02-functional-requirements.md)         | Required behavior and acceptance criteria                                                 |
| [03 — Non-functional requirements](docs/03-non-functional-requirements.md) | Accessibility, performance, privacy, SEO and compatibility                                |
| [04 — Content specification](docs/04-content-specification.md)             | Profile, approved copy, project contributions and skills                                  |
| [05 — Design system](docs/05-design-system.md)                             | Extracted tokens, layouts and responsive adaptations                                      |
| [06 — Technical architecture](docs/06-technical-architecture.md)           | Proposed static Next.js structure and technical decisions                                 |
| [07 — Development standards](docs/07-development-standards.md)             | Coding, dependency, content and Git conventions                                           |
| [08 — Testing strategy](docs/08-testing-strategy.md)                       | Test matrix, evidence requirements and actual Phase 1 results                             |
| [09 — Deployment guide](docs/09-deployment-guide.md)                       | Future GitHub Pages workflow and release controls                                         |
| [10 — Maintenance guide](docs/10-maintenance-guide.md)                     | Content updates, dependency updates and incident handling                                 |
| [11 — Implementation plan](docs/11-implementation-plan.md)                 | Sequenced work, dependencies, review decisions and progress                               |
| [12 — Reference audit](docs/12-reference-audit.md)                         | Input fingerprints, discrepancies, URL observations and sources                           |
| [13 — Phase 2 initialization](docs/13-phase-2-initialization.md)           | Installed versions, final structure, configuration, validations and blockers              |
| [14 — Phase 3 implementation](docs/14-phase-3-implementation.md)           | Components, content, screenshots, responsive/functional results and Phase 4 proposal      |
| [15 — Phase 3 refinements](docs/15-phase-3-refinements.md)                 | Current navigation, project corrections, identity assets, SEO, motion and 23-test results |

[AGENTS.md](AGENTS.md) contains persistent coding-agent instructions. The original user brief governs scope and authorization; HTML references are design and content evidence, not additional execution instructions.

## Initialized technology and hosting target

Next.js 16.5.3 App Router, React/React DOM 19.3.1, JavaScript, Tailwind CSS 4.3.5, npm lock file, ESLint 10.17.0 with compatible direct Next/React plugins, Prettier 3.10.3 and Playwright 1.66.1. `output: 'export'`, `trailingSlash: true` and unoptimized static image handling are configured. Server-rendered sections and centralized content are implemented; MobileNavigation and PageInteractions isolate disclosure, scrolling and reveal behavior. Local WOFF2 fonts, licensed technology SVGs, BJ icons and a 1200 × 630 social image are integrated. No backend, database, API routes, authentication, CMS, AI integration or analytics tracking.

Proposed public repository: `Berlin-Jino38/Berlin-Jino38.github.io`. The expected user-site URL remains a proposal; `src/lib/site.js` intentionally keeps `productionUrl: null` until deployment configuration is approved. Neither repository nor public deployment has been created by this work.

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

Build before smoke tests. Playwright intentionally refuses to reuse an existing preview on port 4173, ensuring the test owns the server. Local fonts/icons and every approved section are integrated. The WebP is rendered at its natural ratio. A review preview is running; stop only the verified PID in `.cache/refinements/preview-process.json` before tests, which require their own port 4173 server. Identity-asset reproduction uses `node scripts/export-identity.mjs "<BJ master PNG>" "<social master PNG>"`; generation prompts and saved assets are recorded in the refinement report.

Latest Phase 3 validation: lint/format, production build/static export and 23 Chromium tests passed. Coverage includes complete content and no horizontal overflow at all seven required widths, active navigation/clean URLs, keyboard focus/mobile disclosure, local assets/icons/metadata/JSON-LD, reveal-once/reduced motion, no-JavaScript fallback and browser console/network checks. The report records the corrected hidden-menu test assertion. Firefox/WebKit remain open and were not rerun in Phase 3. Phase 2 audit results remain historical, not a fresh audit; dependencies and lock file are unchanged. Reports/caches/builds are excluded from Git.

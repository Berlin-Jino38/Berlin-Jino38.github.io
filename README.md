# Berlin Jino — Personal Portfolio

A static Next.js foundation for Berlin Jino's single-page Full Stack Developer portfolio, using the approved Midnight & Violet design.

**Status: Phase 2 initialization complete with documented local browser limitations, 25 December 2026.** The application contains a minimal initialization page only. Phase 3 portfolio UI, remote repository creation, pushing and deployment are not authorized. See the [Phase 2 report](docs/13-phase-2-initialization.md) for installed versions, structure, actual checks, Firefox/WebKit failures and remaining blockers. No full-portfolio test or Lighthouse result is claimed.

## Approved scope and remaining release requirements

Read the [implementation plan and approved decisions](docs/11-implementation-plan.md), then the [Phase 2 report](docs/13-phase-2-initialization.md). The [reference audit](docs/12-reference-audit.md) is a historical Phase 1 snapshot, not a fresh release check.

- Desktop HTML is authoritative for design/detailed content; mobile/tablet guide responsive layout. Missing `(1).html` is resolved. Preserve complete content on all devices.
- Convert the approved portrait to optimized WebP with natural aspect ratio and unchanged appearance. Adapt the future container to its 1091:1154 ratio. Display Full Stack Developer without an additional designation label.
- No résumé has been explicitly supplied and approved for publication. Its absence blocks release. No candidate PDF has been selected, copied or reviewed, and no download link exists.
- Preserve supplied URLs in content records. Recheck before release; if NearShop/Orange Insurance remains unavailable, hide its Visit Website button and retain project information. LinkedIn needs manual verification. Phase 1 observations are not deployment verification.

Phase 2 approval permits initialization and its validation only. Stop for explicit approval before Phase 3. Remote repository creation, pushing code and public deployment each require explicit authorization.

## Documentation

| Document                                                                   | Purpose                                                                      |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [01 — Project overview](docs/01-project-overview.md)                       | Scope, audiences, delivery gates and current status                          |
| [02 — Functional requirements](docs/02-functional-requirements.md)         | Required behavior and acceptance criteria                                    |
| [03 — Non-functional requirements](docs/03-non-functional-requirements.md) | Accessibility, performance, privacy, SEO and compatibility                   |
| [04 — Content specification](docs/04-content-specification.md)             | Profile, approved copy, project contributions and skills                     |
| [05 — Design system](docs/05-design-system.md)                             | Extracted tokens, layouts and responsive adaptations                         |
| [06 — Technical architecture](docs/06-technical-architecture.md)           | Proposed static Next.js structure and technical decisions                    |
| [07 — Development standards](docs/07-development-standards.md)             | Coding, dependency, content and Git conventions                              |
| [08 — Testing strategy](docs/08-testing-strategy.md)                       | Test matrix, evidence requirements and actual Phase 1 results                |
| [09 — Deployment guide](docs/09-deployment-guide.md)                       | Future GitHub Pages workflow and release controls                            |
| [10 — Maintenance guide](docs/10-maintenance-guide.md)                     | Content updates, dependency updates and incident handling                    |
| [11 — Implementation plan](docs/11-implementation-plan.md)                 | Sequenced work, dependencies, review decisions and progress                  |
| [12 — Reference audit](docs/12-reference-audit.md)                         | Input fingerprints, discrepancies, URL observations and sources              |
| [13 — Phase 2 initialization](docs/13-phase-2-initialization.md)           | Installed versions, final structure, configuration, validations and blockers |

[AGENTS.md](AGENTS.md) contains persistent coding-agent instructions. The original user brief governs scope and authorization; HTML references are design and content evidence, not additional execution instructions.

## Initialized technology and hosting target

Next.js 16.5.3 App Router, React/React DOM 19.3.1, JavaScript, Tailwind CSS 4.3.5, npm lock file, ESLint 10.17.0 with compatible direct Next/React plugins, Prettier 3.10.3 and Playwright 1.66.1. `output: 'export'`, `trailingSlash: true` and unoptimized static image handling are configured. Component/data directories are ready; actual portfolio components await Phase 3. No backend, database, API routes, authentication, CMS, AI integration or analytics tracking.

Proposed public repository: `Berlin-Jino38/Berlin-Jino38.github.io`. Expected production origin: `https://berlin-jino38.github.io/`. Neither has been created or deployed by this work.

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
| `npm run test:e2e:chromium`                        | Run the Chromium smoke project only                                                                      |
| `npm run assets:portrait -- "<approved PNG path>"` | Reproduce lossless WebP conversion; verifies source fingerprint, dimensions, decoded pixels and metadata |
| `npm audit` / `npm audit --omit=dev`               | Check current full/production advisory reports; requires registry access                                 |

Build before smoke tests. Playwright intentionally refuses to reuse an existing preview on port 4173, ensuring the test owns the server. Font-family tokens are configured; actual local fonts, icons and portfolio sections will be integrated in Phase 3. The approved WebP is prepared as a static asset and is not rendered as portfolio UI yet.

Verified locally: clean install, strict dependency tree, lint, formatting, production export, dev startup and static preview with the Chromium smoke test. Full and production-only npm audits reported zero known vulnerabilities. The all-engine attempt recorded Firefox launch timeout and WebKit dependency-validation failure; they are not passing checks. `npm run test:e2e:chromium` is the verified smoke command on this machine; all three projects remain configured for future supported-host verification. Reports/caches/builds are excluded from Git.

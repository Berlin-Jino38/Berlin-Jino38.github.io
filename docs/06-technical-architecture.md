# 06 — Technical architecture

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original résumé is withheld pending an approved replacement. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Status: Implemented static architecture. Initialization details remain in [13](13-phase-2-initialization.md); current production and post-launch status is in [19](19-phase-7-production-deployment.md).

## Architecture and rendering

Use one Next.js App Router page assembled from static server components. Approved JavaScript data modules feed reusable section and UI components. The root layout supplies local fonts, site metadata and global styles. A small client component owns the mobile navigation disclosure. Native anchors implement work navigation and Back to Top; no router library or global state manager is needed.

At build time, Next.js generates the page and static metadata outputs. Visitors receive HTML, compiled CSS, local assets and the minimal JavaScript required for hydration/navigation. Hosting serves `out/` with no Node process. Build-time server components do not introduce a deployed backend.

Configure `output: 'export'`, `trailingSlash: true` and static-compatible image delivery. Do not enable request-dependent features, Server Actions, ISR, middleware/proxy, runtime headers, cache components or partial prefetching incompatible with export. See [Next.js static export](https://nextjs.org/docs/app/guides/static-exports).

## Dependency and runtime selection

| Area              | Phase 2 selection                                                                                  | Rationale / initialization check                                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js           | `24.24.0` LTS, pinned by `.nvmrc` and compatible engine range                                      | Official current 24.x security release. Project-local runtime leaves older system `24.16.0` unchanged. Archive checksum verified.                                 |
| Package manager   | npm `11.21.3`, `package-lock.json`, strict engine/peer checks                                      | Bundled with the selected runtime; clean `npm ci` installation. Windows `.cmd` shim avoids policy changes.                                                        |
| Next.js           | `16.5.3`                                                                                           | Registry stable tag confirmed; newer than December security fix `16.5.2`. Static export configured.                                                               |
| React / React DOM | `19.3.1` / `19.3.1`                                                                                | Stable, matching and compatible with selected Next.js peers; no prereleases.                                                                                      |
| Tailwind CSS      | `4.3.5`, `@tailwindcss/postcss` `4.3.5`, PostCSS `8.5.35`                                          | Approved legacy tokens mapped into CSS theme definitions; local compilation only.                                                                                 |
| ESLint            | `10.17.0`, official `@next/eslint-plugin-next` `16.5.3`, compatible React/Hooks/JS/globals plugins | Direct flat-plugin integration avoids legacy preset peer conflicts and EOL ESLint 9. See exact supporting package versions in [13](13-phase-2-initialization.md). |
| Formatting        | Prettier `3.10.3`, `eslint-config-prettier` `10.2.0`                                               | Formatting separate from semantic lint rules.                                                                                                                     |
| Browser testing   | `@playwright/test` `1.66.1`                                                                        | JavaScript config; Chromium, Firefox and WebKit projects with isolated browser cache.                                                                             |
| Asset conversion  | Sharp `0.35.6`, development-only direct dependency                                                 | Reproducible lossless portrait conversion with dimension/pixel/metadata verification; no runtime image service.                                                   |
| Static preview    | `serve` `14.2.8`, development-only                                                                 | Loopback `out/` preview without SPA fallback; no `next start`.                                                                                                    |
| Future audits     | axe and Lighthouse not installed in Phase 2                                                        | Defer unused dependencies until an authorized full-testing phase; no scores claimed.                                                                              |

All direct packages are exactly pinned; npm generated the lock, strict resolution and `npm ls --all` verify peers, and full/production audit results are in [13](13-phase-2-initialization.md). Direct package license metadata is MIT or Apache-2.0; project code remains UNLICENSED rather than assigning an unapproved open-source license. See [Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [Tailwind's guide](https://tailwindcss.com/docs/installation/framework-guides/nextjs) and [direct ESLint-plugin integration](https://nextjs.org/docs/app/api-reference/config/eslint#using-the-plugin-directly).

## Approved target directory structure

This is the approved complete-project target, not a claim that all metadata/workflow files exist. The [Phase 2 tree](13-phase-2-initialization.md#final-phase-2-folder-structure) is historical; current components/data/assets are described in [14](14-phase-3-implementation.md) and the [refinement inventory](15-phase-3-refinements.md#changed-file-structure). `robots.js` and `seo.js` now exist; `sitemap.js` and deployment workflows remain deferred. The proposed ResumeLink is implemented as ResumeAction to represent unavailable content with a disabled button.

```text
portfolio/
  .github/workflows/deploy.yml       # validation and Pages deployment
  docs/                             # current documentation and evidence
  public/
    images/                         # approved portrait/WebP and share image
    icons/                          # local technology assets with attribution
    fonts/                          # licensed WOFF2 assets and notices
    documents/Berlin-Jino-Resume.pdf # only after explicit selection/privacy review
    .nojekyll                       # preserve Next.js underscore assets on Pages
  src/
    app/
      layout.js
      page.js
      globals.css
      icon.svg
      robots.js
      sitemap.js
      not-found.js
    components/
      layout/Header.js
      layout/MobileNavigation.js
      layout/Footer.js
      sections/Hero.js
      sections/About.js
      sections/Experience.js
      sections/ProfessionalProjects.js
      sections/IndependentProject.js
      sections/Skills.js
      sections/Contact.js
      ui/SectionHeading.js
      ui/ProjectCard.js
      ui/TechnologyBadge.js
      ui/ExternalLink.js
      ui/ResumeLink.js
      ui/Icon.js
    data/
      profile.js
      experience.js
      projects.js
      skills.js
      navigation.js
    lib/site.js
  tests/e2e/
  AGENTS.md
  README.md
  next.config.mjs
  postcss.config.mjs
  eslint.config.mjs
  playwright.config.js
  .prettierrc.json
  .prettierignore
  .gitignore
  .nvmrc
  package.json
  package-lock.json
```

This retains the brief's approved architecture. Phase 2 added project-local Playwright/portrait scripts and explicit tooling. Phase 3 implemented header/sections/shared UI, five data modules and local assets. Refinements add PageInteractions, the static SEO helper/robots route, identity export script and regression tests. No dependencies, lock file or framework/tool configuration changed. Production-origin SEO/workflows await approval.

## Content model and component boundaries

`profile.js`: public identity, role, biography, education, contact destinations and reviewed resume download availability. `experience.js`: employer, dates and responsibilities. `projects.js`: generic business-domain IDs/names, categories, roles, descriptions, contribution groups and technology stacks; no professional project URLs or action records. Independent work retains its approved public URL and lifecycle/ownership. `skills.js` and `navigation.js` retain their existing roles.

`site.js` centralizes title, description, keywords, the local social image and an intentionally null production URL. `seo.js` creates Metadata API/JSON-LD/robots/sitemap-ready records and rejects local/placeholder production configuration. Components do not fetch project websites at runtime. `ExternalLink` applies secure attributes; ResumeAction has no active anchor while the approved PDF is absent. MobileNavigation controls disclosure state and accessibility; PageInteractions is the second small client island for native clean-URL scrolling, scroll spy and one-time reveals. Seven section measurements are coalesced with requestAnimationFrame; IntersectionObserver handles reveals. Other content components remain server-rendered.

Do not maintain independent desktop/mobile data sets that can lose facts or drift. Approved D-02 requires full content at every viewport, without duplicated content/IDs. No analytics script is included.

## Assets, metadata and export paths

Phase 2 configures static-compatible `next/image` with `unoptimized`; the approved lossless WebP is prepared locally. Do not use the default runtime optimizer or an external image service. Phase 3 integrated the natural-ratio portrait with explicit dimensions/sizes and licensed local WOFF2 files. No remote font requests occur. Initialization-only statements above are historical; current implementation evidence is in 14.

Person/WebSite/ProfilePage JSON-LD is generated from approved modules and safely serialized. The Metadata API supplies canonical, Open Graph and absolute image URLs using the production origin in `src/lib/site.js`, alongside local browser/Apple icons. Static robots and sitemap routes export the production sitemap reference and single canonical page. The earlier URL-independent foundation is historical in [15](15-phase-3-refinements.md); completed production metadata is recorded in [16](16-phase-4-optimization.md).

Expected user-site origin is `https://berlin-jino38.github.io/`, so `basePath` is empty and no repository-name asset prefix is needed. Set no custom domain. If the repository or hosting path changes, review base path, canonical, sitemap, font/image/document paths and all export tests before publication. Never use local disk paths in public markup.

## Continuous integration and security boundaries

The validation/build job has read-only repository access: locked install, explicit lint/format, dependency audit, production export guards, static preview and all three browser engines. Development pushes validate only; main pushes deploy automatically after successful validation. A separate deployment job consumes that exact artifact, uses only `pages: write` and `id-token: write`, and targets the main-restricted `github-pages` environment. Immutable action pins and non-cancelling main/deployment concurrency preserve release controls. Pull requests and manual runs validate only. See [09](09-deployment-guide.md) for the full policy and repository-setting checks.

No secrets belong in client code. Static export cannot implement custom runtime headers; document only headers actually supported and verified at the destination. Publication authorization is defined in [09](09-deployment-guide.md).

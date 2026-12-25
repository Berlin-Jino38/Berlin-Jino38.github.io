# 06 — Technical architecture

Status: architecture approved 25 December 2026; Phase 2 foundation initialized, with actual validation and the final Phase 2 inventory in [13](13-phase-2-initialization.md). Phase 3 sections, shared components, content modules and licensed assets are implemented; see [14](14-phase-3-implementation.md). Full metadata and workflows in the target remain future work. Remote/push/deployment actions are not authorized.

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

This is the approved complete-project target, not a claim that all metadata/workflow files exist. The [Phase 2 tree](13-phase-2-initialization.md#final-phase-2-folder-structure) is historical; current sections/components/data/assets are described in [14](14-phase-3-implementation.md). Phase 3 implements the UI and data; full metadata and deployment files remain deferred. The proposed ResumeLink is implemented as ResumeAction to represent unavailable content with a disabled button.

```text
portfolio/
  .github/workflows/deploy.yml       # added only during authorized implementation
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

This retains the brief's approved architecture. Phase 2 added project-local Playwright/portrait scripts and explicit tooling. Phase 3 implemented header/sections/shared UI, all five data modules and licensed local fonts/icons. Full metadata and workflow files await later authorized phases; no dependency/configuration changes were needed for the UI.

## Content model and component boundaries

`profile.js`: public identity, Full Stack Developer role, biography, education, contact destinations and résumé availability; no secondary official designation. `experience.js`: employer, dates and responsibilities. `projects.js`: stable IDs, names, categories, roles, descriptions, contribution groups, labels, original public URLs and separate action visibility. Under D-06, release checks can hide NearShop/Orange Insurance buttons without erasing URL records or project content. Independent work also carries lifecycle/ownership. `skills.js`: ordered categories and item/icon mappings. `navigation.js`: labels and anchor IDs. All five modules are implemented in Phase 3 and consumed by server-rendered sections.

`site.js` centralizes production origin, title, description and canonical/share URLs. Components consume these modules; they do not fetch project websites at runtime. `ExternalLink` applies secure attributes; `ResumeLink` must not create an active anchor when the approved asset is absent. `MobileNavigation` controls disclosure state, selection/Escape closure and resize cleanup. Other content components remain server-rendered unless an actual interaction requires a client boundary.

Do not maintain independent desktop/mobile data sets that can lose facts or drift. Approved D-02 requires full content at every viewport, without duplicated content/IDs. No analytics script is included.

## Assets, metadata and export paths

Phase 2 configures static-compatible `next/image` with `unoptimized`; the approved lossless WebP is prepared locally. Do not use the default runtime optimizer or an external image service. Phase 3 integrated the natural-ratio portrait with explicit dimensions/sizes and licensed local WOFF2 files. No remote font requests occur. Initialization-only statements above are historical; current implementation evidence is in 14.

Provide Person JSON-LD from approved structured data. Metadata includes canonical, Open Graph, social card and icon URLs. `robots.js` and `sitemap.js` are build-time metadata outputs, not product APIs; make them explicitly static and verify exported `robots.txt`/`sitemap.xml`. If the selected framework version cannot export them reliably, use equivalent static public files with centrally generated URLs and document the change.

Expected user-site origin is `https://berlin-jino38.github.io/`, so `basePath` is empty and no repository-name asset prefix is needed. Set no custom domain. If the repository or hosting path changes, review base path, canonical, sitemap, font/image/document paths and all export tests before publication. Never use local disk paths in public markup.

## Continuous integration and security boundaries

Plan a validation/build job with read-only repository access: locked install, explicit lint/format, production export, static preview, browser tests and audit evidence. A separate approved deployment job consumes that exact artifact, uses `pages: write` and `id-token: write`, and targets the `github-pages` environment. Branch/environment protections and a manual release gate prevent unapproved publication. Recheck current official action releases and pin reviewed immutable commits when implementation begins.

No secrets belong in client code. Static export cannot implement custom runtime headers; document only headers actually supported and verified at the destination. Publication authorization is defined in [09](09-deployment-guide.md).

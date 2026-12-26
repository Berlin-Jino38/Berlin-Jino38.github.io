# 14 — Phase 3 implementation

Status: **Phase 3 implementation and owner-requested refinements complete**, 26 December 2026. Current evidence is in [15 — Phase 3 refinements](15-phase-3-refinements.md): consistent name, scroll spy/clean URLs, corrected projects, local identity/social assets, SEO/JSON-LD/robots foundation, one-time motion and **23/23 Chromium tests**. Production URL configuration remains deferred. Phase 4, remote creation, pushes and deployment are not authorized.

This document retains the initial 25 December implementation record below. Its original URL availability, native hash navigation, single-client-component description and 14-test result are historical. The refinement report supersedes those details and updates the review preview process to `.cache/refinements/preview-process.json`. Current seven-width/full-page/top screenshots are regenerated at the paths below; focused reference-comparison images remain the initial capture.

## Local preview and review assets

Working local preview: **http://127.0.0.1:4173/**. It serves the production `out/` export, not a Next.js runtime. A hidden background process was started and its actual HTTP 200 response and portfolio markup verified. Local process record: `.cache/phase3/preview-process.json`; logs: `.cache/phase3/preview.stdout.log` and `.cache/phase3/preview.stderr.log`. Stop only the PID in that record when finished reviewing. Automated Playwright tests own port 4173 and intentionally refuse to reuse an existing server, so stop this review process before rerunning them.

Primary visual review:

- [Desktop full page, 1440 px](../.cache/phase3/screenshots/portfolio-1440.png) · [desktop top](../.cache/phase3/screenshots/portfolio-1440-top.png)
- [Tablet full page, 768 px](../.cache/phase3/screenshots/portfolio-768.png) · [tablet top](../.cache/phase3/screenshots/portfolio-768-top.png)
- [Mobile full page, 390 px](../.cache/phase3/screenshots/portfolio-390.png) · [mobile top](../.cache/phase3/screenshots/portfolio-390-top.png)
- [Professional project cards](../.cache/phase3/screenshots/portfolio-1440-projects.png) · [independent project](../.cache/phase3/screenshots/portfolio-1440-independent.png) · [mobile contact](../.cache/phase3/screenshots/portfolio-390-contact.png)

Screenshots and reports are local review artifacts in ignored `.cache/`; they are not committed or deployed. Links work in this workspace; a fresh checkout must generate the artifacts again.

Focused section captures temporarily hide the sticky header only while taking the image, avoiding a floating header across the crop. Full-page and top-of-page screenshots preserve the actual page unchanged.

## Completed implementation

- Implemented sticky header, desktop navigation, mobile disclosure, hero, About/education/location, experience timeline, six professional projects, prominent independent project, eight skill categories, contact cards and footer in approved order.
- Populated the five approved JavaScript content modules. Rendered all 26 professional contribution items, nine experience responsibilities, ten independent-project contributions, three About paragraphs and 26 skill items on every viewport.
- Added reusable layout, heading, button, résumé, link, icon, badge, contribution-list, project-card and social-link components.
- Integrated the approved 1091 × 1154 local WebP without cropping, stretching, retouching or format changes in this phase. The container follows its natural ratio.
- Added licensed local Space Grotesk, Inter and JetBrains Mono WOFF2 fonts through `next/font/local`, and local technology SVGs with attribution. No runtime CDN/font/icon dependency.
- Implemented section anchors, work action, public social/email links, available project actions, Back to Top, skip link, visible focus, native disabled résumé controls and reduced motion.
- Preserved dependency versions, lock file and framework/tool configuration. No dependency was installed or upgraded; no backend, API route, database, authentication, analytics or AI feature was added.

## Component architecture

`src/app/page.js` composes the server-rendered page. `layout.js` supplies existing metadata and local font variables. `globals.css` retains the approved Tailwind theme tokens and adds semantic layout/component rules; responsive compositions use 768 px and 1024 px transitions. No UI framework or state library was added.

| Area        | Components / responsibility                                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout      | Header, Footer, Container; consistent 1200 px maximum outer container                                                                                            |
| Interaction | MobileNavigation is the only authored client component; real button, aria state/control pairing, Escape/focus return, selection/outside closure and resize reset |
| Sections    | Hero, About, Experience, ProfessionalProjects, IndependentProject, Skills, Contact                                                                               |
| Shared UI   | SectionHeading, Button, ResumeAction, ExternalLink, Icon, TechnologyIcon, TechnologyBadge, ContributionList, ProjectCard, SocialLinks                            |
| Data        | `profile.js`, `experience.js`, `projects.js`, `skills.js`, `navigation.js`                                                                                       |
| Foundation  | Existing `site.js`, export configuration, static preview and browser-cache wrapper retained                                                                      |

All static copy stays in server-rendered modules/components. Only navigation state requires browser JavaScript. Native anchors and mailto links do not require a service. Complete content and work navigation were also verified with JavaScript disabled. Footer navigation remains a native fallback on small screens without JavaScript; the enhanced mobile disclosure requires JavaScript.

The original architecture's proposed `ResumeLink` name is implemented as `ResumeAction` because the missing PDF is represented by a disabled button, not an invalid link. This is a naming/semantics refinement, not a scope change. Placeholder `.gitkeep` files were removed from populated directories; résumé and future workflow placeholders remain.

## Content integration and privacy

The desktop HTML and `04-content-specification.md` remain authoritative. A source-level check compared all professional list items with the desktop HTML, in order, and checked implemented descriptions/contributions against the approved document. Result: PASS, including 26 professional items, nine responsibilities, ten independent contributions and all eight/26 skill categories/items. Evidence: `.cache/phase3/content-privacy-review.json`.

Team wording is retained for 4Labs/NearShop; Orange Insurance's independent ownership applies specifically to its CMS portal; Manpower retains selected frontend/backend scope and contains no GraphQL or website action. Only Full Stack Developer is displayed. David Welding Works has one public live link and no private source repository, provider disclosure or personal relationships. General hosting tools remain in the approved skills section only.

The résumé is unavailable: three visible native disabled controls retain the reference button placement, with an accessible unavailable description and no PDF href/download attribute. No PDF was selected, fabricated or copied. This remains a release blocker.

Project URL checks were repeated on 25 December 2026:

| Project             | Direct GET observation                    | UI action                                             |
| ------------------- | ----------------------------------------- | ----------------------------------------------------- |
| 4Labs Technologies  | 200, redirect to supplied site's www host | Shown, original supplied URL retained                 |
| NearShop            | 502                                       | Hidden; full project and original URL record retained |
| Orange Insurance    | ENOTFOUND                                 | Hidden; full project and original URL record retained |
| Manpower            | No URL supplied                           | No action                                             |
| Avina Naturale      | 200                                       | Shown                                                 |
| FOCP Zakat          | 200, redirect to supplied site's www host | Shown                                                 |
| David Welding Works | 200                                       | Public live action shown                              |

These are point-in-time diagnostics, not release verification or evidence of authorship. LinkedIn's prior automated-access restriction remains a manual verification item. No replacement URLs were invented. External website/profile actions use `_blank` plus `noopener noreferrer`; email actions use the approved mailto destination. Functional tests do not submit forms, send email or navigate to external services.

## Design comparison and approved adaptations

Rendered all three provided HTML references in Chromium, using local copies with embedded licensed fonts and the supplied portrait instead of the remote placeholder. The original reference layout/copy, including its 4:5 frame, was retained for comparison. The reference's browser Tailwind compiler and Material Symbols were cached/embedded only in ignored review copies; they are absent from the application and export. No supplied source file was changed.

Compared the reference and implementation top/full-page screenshots. Measured H1/H2 sizes, hero padding, primary surface color and outer container width match at all three target sizes:

| Width | H1 / H2    | Hero vertical padding | Outer container |
| ----- | ---------- | --------------------- | --------------- |
| 390   | 32 / 28 px | 32 px                 | 390 px          |
| 768   | 64 / 36 px | 64 px                 | 768 px          |
| 1440  | 64 / 36 px | 96 px                 | 1200 px         |

Primary surface is `#101019`; typography, palette, rounded bordered cards, alternating surfaces and button hierarchy follow the references. Evidence: `.cache/phase3/reference-metrics.json` and `.cache/phase3/visual-comparison.json`; comparison images are `reference-{390,768,1440}.png` and matching `-top.png` files under the screenshot directory.

Intentional differences: the portrait follows approved natural dimensions instead of 4:5 cropping; mobile/tablet retain full content and all eight categories; unavailable website actions are omitted; résumé actions are disabled; real contacts replace placeholders; brief-approved full project names are used; and local SVG interface glyphs replace the remote icon font. The resulting page heights differ from abbreviated prototypes. Tablet hero gaps were adjusted to its more compact reference rhythm. These are fidelity adaptations, not a new visual concept. No pixel-identical comparison is claimed.

Visual inspection caught descriptions repeated outside the experience/independent cards by an overly broad heading prop spread. Restricted those headings to eyebrow/title and added count assertions. The final export/screenshots include that correction.

## Responsive validation and screenshots

Each width ran the complete-content assertions, document overflow check (≤1 px tolerance), visible text/control/image horizontal bounds check and project-card overlap check, then captured a full-page screenshot after fonts/images finished loading. All seven passed. No global overflow clipping, line clamping or content hiding was used to obtain the result. Desktop card rows and the mobile/tablet contact/skill layouts were also visually reviewed.

| Width | Full-page PNG height | Outcome |
| ----- | -------------------- | ------- |
| 320   | 12836 px             | PASS    |
| 375   | 11670 px             | PASS    |
| 390   | 11586 px             | PASS    |
| 768   | 7791 px              | PASS    |
| 1024  | 7104 px              | PASS    |
| 1440  | 6806 px              | PASS    |
| 1920  | 6806 px              | PASS    |

Additional images: `portfolio-320.png`, `portfolio-375.png`, `portfolio-1024.png`, `portfolio-1920.png`. Main image links are above. Heights are captured artifact dimensions, not fixed CSS sizes.

## Actual checks and results

Windows/PowerShell; existing project-local Node 24.24.0 LTS and npm 11.21.3; unchanged Next.js 16.5.3, React 19.3.1, Tailwind 4.3.5, ESLint 10.17.0, Prettier 3.10.3, Playwright 1.66.1. Elevated child-process access was required by the managed sandbox, as in Phase 2. No approval-review rejection occurred.

| Executed check                             | Result                                                                                                                                                                        |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                             | PASS, zero warnings                                                                                                                                                           |
| `npm run format` / `npm run format:check`  | PASS; final documentation check repeated before commit                                                                                                                        |
| `npm run build`                            | PASS; `/` and framework not-found output are static; `out/` generated                                                                                                         |
| `npm run test:e2e:chromium -- --workers=2` | Final run: **14 passed in 22.9 s** against the final export                                                                                                                   |
| Core scope and links                       | PASS: required section order/unique IDs, project contributions/ownership, allowed public actions, hidden unavailable actions, disabled résumé, no placeholders/form/tel links |
| Navigation/interaction                     | PASS: desktop anchors, work action, Back to Top, mobile keyboard/Escape/selection/outside closure/resize reset, skip/focus, reduced motion                                    |
| Static delivery and errors                 | PASS: local fonts, image dimensions/ratio, local assets, expected missing-asset 404; zero observed browser errors/failed requests or third-party requests in the asset check  |
| No-JavaScript content                      | PASS: complete approved content and native work anchor                                                                                                                        |
| Seven responsive widths                    | PASS; full content, no measured horizontal overflow or project-card overlap; screenshots captured                                                                             |
| Reference comparison                       | PASS for measured typography/padding/color/container values; screenshot review and approved differences recorded above                                                        |
| Content/privacy source review              | PASS for the scoped source/approved-copy checks; no TS application files, API routes, unapproved PDF or matched credential patterns                                           |
| Dependency/config retention                | Git diff confirms package manifest, lock and framework/lint/Playwright configuration unchanged                                                                                |
| Working local review preview               | HTTP 200 and portfolio markup verified at loopback URL; left running for review                                                                                               |

The first suite attempt had 13 passes and one timeout: its outside-click check targeted a heading covered by the open mobile menu. Corrected the test to click the visible area below the disclosure, without force-clicking or bypassing a dependency check. Preserved that report/trace at `.cache/phase3/first-test-attempt/`. A subsequent 14/14 pass preceded the duplicate-description visual correction; the final 14/14 run above includes that correction and new duplicate-count assertions. Latest Playwright HTML report is `playwright-report/index.html`; generated evidence is ignored by Git.

Firefox/WebKit were not rerun during Phase 3. Their Phase 2 launch timeout and host-library validation failures remain unresolved and are not passing results. No OS libraries were installed or dependency checks disabled. No new npm audit, axe run, full WCAG/screen-reader audit, Lighthouse audit, field performance measurement, résumé-download test or live-site verification is claimed in this phase.

## Asset provenance

Local font files: Space Grotesk Latin variable WOFF2 (22288 bytes), Inter Latin variable WOFF2 (48368), JetBrains Mono Latin variable WOFF2 (40404). Each has its own `LICENSE-*.txt` in `public/fonts/`, preserving SIL OFL 1.1 notices. Fonts were obtained from Google Fonts' served WOFF2 sources and checked for valid WOFF2 signatures; OFL files came from the official google/fonts directories.

The staged whitespace check found trailing spaces in two upstream font license files. Normalized only line endings/trailing whitespace and verified unchanged license wording; font binaries were untouched. Regenerated the static export and verified the review URL still returned HTTP 200.

Seventeen recognizable technology SVGs come from Simple Icons revision `8bfa5320cbdd23ae5160ec5bb74e8464d1f48480`. CC0 text and attribution are in `public/icons/`. Decorative logos retain visible adjacent labels; generic interface symbols cover concepts without brand marks. The LinkedIn mark comes from the supplied HTML. Download sources, byte sizes and SHA-256 fingerprints are recorded locally in `.cache/phase3/assets.json`.

Sources: [Space Grotesk](https://github.com/google/fonts/tree/main/ofl/spacegrotesk), [Inter](https://github.com/google/fonts/tree/main/ofl/inter), [JetBrains Mono](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono), [Simple Icons license](https://github.com/simple-icons/simple-icons/blob/8bfa5320cbdd23ae5160ec5bb74e8464d1f48480/LICENSE.md). Existing portrait remains the approved Phase 2 derivative; no new image edits occurred.

## Git, known issues and blockers

Work is on `development`; `main` remains the initialization baseline. No remote exists and nothing has been pushed or deployed. Source, license notices and maintained documentation are included in the local Phase 3 commit; caches, screenshots, reports, source reference copies and generated output are excluded. Final branch/working-tree status is verified after committing the completion documentation.

Release remains blocked by the missing approved résumé and outstanding later-phase acceptance work. Firefox/WebKit need a verified supported host. LinkedIn needs manual verification and displayed project URLs need release rechecks using the amended action policy. SEO/social metadata, favicon, robots and Person/WebSite/ProfilePage foundation are now complete in [15](15-phase-3-refinements.md); production URLs/sitemap remain deferred in the [release checklist](09-deployment-guide.md#pending-production-seo-configuration). Comprehensive accessibility and measured performance targets remain outstanding. This UI preview is not a public release or a claim of WCAG conformance/Lighthouse scores.

## Proposed Phase 4 plan — not started

1. Measure the final production export with approved mobile/desktop Lighthouse runs and retain actual reports; identify causes before changing assets or bundles.
2. When deployment configuration is approved, finalize canonical/absolute sharing/data URLs and static sitemap/robots reference using the implemented SEO foundation; verify every exported URL. Icons, social image, URL-independent metadata and structured data are already complete.
3. Review generated font/image/JavaScript delivery and layout stability, prioritization and cache behavior; optimize only measured needs without changing the approved appearance or introducing tracking.
4. Extend accessibility automation/manual keyboard, zoom/reflow, contrast and assistive-technology checks; resolve findings and verify supported browser coverage.
5. Repeat content/privacy/dependency review and project availability checks, integrate only the owner's later-approved public résumé, and prepare the subsequent comprehensive test/release candidate without publication.

Stop after Phase 3 and wait for explicit Phase 4 authorization.

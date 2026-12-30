# 03 — Non-functional requirements

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original résumé is withheld pending an approved replacement. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Status: Current implementation and release criteria. Historical performance/accessibility results remain in [16](16-phase-4-optimization.md) and [17](17-phase-5-testing.md). Current production and post-launch validation is in [19](19-phase-7-production-deployment.md).

## NFR-01 — Static architecture and maintainability

Use Next.js App Router with JavaScript and static generation. `next build` with `output: 'export'` must produce deployable HTML/CSS/JS in `out/`. No runtime server, request-dependent routes, cookies, Server Actions, database, authentication, CMS, AI integration or portfolio API routes. Keep cache components and other features incompatible with export disabled. See the [official static export guide](https://nextjs.org/docs/app/guides/static-exports).

Separate approved content from presentation, centralize visual tokens and limit client components to interaction. Dependencies must have a concrete need, compatible stable versions and a committed npm lock file. Documentation must track requirements, decisions, changes and actual evidence.

## NFR-02 — Responsive and browser compatibility

Validate 320, 375, 390, 768, 1024, 1440 and 1920 CSS-pixel widths. Required outcomes: no page-level horizontal scrolling, clipped text, overlaps, distorted portrait, missing actions or unreadable labels. Validate intermediate widths around navigation/grid transitions as needed. Do not solve defects with global `overflow-x: hidden`.

Use Chromium, Firefox and WebKit where supported. Run the cross-browser suite in Linux CI if a local engine is unavailable and document platform limitations. Check portrait and controls at increased text size, 200% zoom and reflow equivalent to 320 CSS pixels. Unsupported browser engines are recorded, never reported as passed.

## NFR-03 — Accessibility

Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) with semantic header/navigation/main/footer, one H1, meaningful H2/H3 hierarchy, descriptive links and portrait alt text. All actions must be keyboard-operable with visible focus; the sticky header must not obscure focus or anchor destinations. Include a visible-on-focus skip link, appropriate names/states for the mobile menu and sufficient target sizes. Aim for 44 × 44 CSS-pixel controls; meet WCAG's 24 × 24 minimum or applicable spacing exceptions.

Normal text requires 4.5:1 contrast; large text 3:1; essential non-text control boundaries and states 3:1 where applicable. Reference outline colors are too subtle to act as the only control indicator. Text-labelled links and clearly filled buttons must remain identifiable; use the accent for focus indicators. Respect reduced motion and avoid flashing, excessive animation or automatic movement.

Automated axe/Lighthouse checks supplement manual keyboard, zoom, reflow and screen-reader checks. Automated scores alone do not establish WCAG conformance. Track violations, affected criteria and resolutions in the test record.

## NFR-04 — Performance and asset delivery

Target Lighthouse Performance, Accessibility, Best Practices and SEO scores of 95+ against the production export. Run mobile and desktop profiles, record tool/browser versions and settings, use three runs per profile to report median and range, and retain reports. These are targets, not asserted results or automatic proof of accessibility.

Aim for LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 at the 75th percentile when sufficient real-user data exists, following [Core Web Vitals guidance](https://web.dev/articles/vitals). A new site may have no field data; label lab measurements as lab measurements and do not substitute Lighthouse's blocking-time metric for measured field INP.

Serve local WebP portrait variants without altering appearance or proportions, explicit image dimensions and appropriate responsive sizes. Prioritize the hero image; lazy-load any future below-fold images. Self-host licensed WOFF2 fonts with `font-display: swap`, load necessary weights only, reserve layout space and minimize client JavaScript. Do not ship Tailwind's CDN compiler or remote icon/font dependencies. Measure output sizes before setting tighter budgets; no arbitrary bundle limit is claimed as met.

## NFR-05 — SEO

Use the title `Berlin Jino | Full Stack Developer`. The owner's Phase 3 description is implemented: “Berlin Jino is a Full Stack Developer with 3+ years of professional experience in React.js, Next.js, Node.js, Express.js, Strapi, WordPress and API integration.” Keywords contain only relevant approved technologies/name/role.

The owner's refinement explicitly defers production URL configuration until deployment approval. Keep `site.productionUrl` unset; do not publish the provisional destination or localhost in SEO. Current export includes title/description, author/robots, Open Graph and Twitter fields, root-relative local social-image paths, local favicon/Apple icons, static robots rules and semantic HTML/alt text. Canonical, Open Graph URL, absolute social images, URL-dependent structured data, sitemap.xml and the robots sitemap reference remain release tasks in [09](09-deployment-guide.md#production-seo-configuration). Use build-time static metadata, avoiding runtime generation dependencies.

Person JSON-LD may include name, public role, public location, email, profile URLs and education from approved data. Do not include phone, home address, unverified claims or private project details. Use Full Stack Developer as the public role without adding an official-designation label (approved D-04). Verify JSON validity, metadata URLs and exported assets. Do not submit to external indexing services without authorization.

## NFR-06 — Privacy and security

The repository is public. Publish no credentials, tokens, API keys, unapproved personal numbers, private documents, confidential client information or private source-repository links. David Welding Works must not expose personal relationships or its hosting provider in content, code, docs, asset metadata or Git history. Its public URL is permitted. Names of hosting tools remain permitted in the general skills section only.

Review the explicitly selected résumé's text, metadata, annotations, attachments and links for sensitive material before copying it into `public/`. Never silently redact or publish an alternative. Ask for an approved public version if needed. Review portrait metadata and do not redistribute unnecessary embedded personal information.

Use secure external-link attributes and protocol-appropriate destinations. Avoid remote runtime scripts and raw injection of untrusted content. Serialize approved JSON-LD safely. Review dependency advisories, distinguish production from development exposure, fix or document findings and obtain a release decision for unresolved material risks.

Exclude dependencies, `.next/`, `out/`, temporary files, environment files and test artifacts from version control. No secret is needed in the application; CI uses GitHub's scoped deployment token. Static export does not support Next.js runtime headers; do not claim custom security headers are configured on GitHub Pages without platform support and direct verification.

## NFR-07 — Reliability and verifiability

Local assets and internal anchors must resolve. Professional project URLs and actions are removed for confidentiality. Recheck only the independent project and approved profile links before release; keep email and telephone actions native. The withheld résumé must return 404. Treat profile bot restrictions separately from outages.

Use reproducible locked installs and explicit lint, formatting, production build and Playwright commands. Never claim a test passed without running it. Document failures, skipped engines and missing release assets. Approval must precede remote repository creation, pushes and public deployment; documentation approval is a separate gate.

## Current measurements

Phase 1 source-token contrast and input/link/environment inspections remain recorded in [design calculations](05-design-system.md#accessibility-observations) and [Phase 1 evidence](08-testing-strategy.md#actual-phase-1-results). Consult [13](13-phase-2-initialization.md) for executed foundation checks; they do not establish full-product accessibility, Lighthouse targets, field metrics or production availability.

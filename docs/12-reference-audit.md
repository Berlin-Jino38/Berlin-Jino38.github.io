# 12 — Reference and URL audit

Historical Phase 1 inspection snapshot, 25 December 2026. Scope: supplied local inputs, source inspection, read-only URL checks and technical documentation. Statements below about missing approval, no conversion, no Git or no installation describe Phase 1, not the current initialization. Original inputs remain unchanged. Initialization results are in [13](13-phase-2-initialization.md); current UI results/screenshots are in [14](14-phase-3-implementation.md).

## Approved follow-up

The owner approved D-01–D-06 and Phase 2 initialization after this audit: desktop HTML is authoritative, complete content remains across devices, the portrait uses optimized WebP with a natural-ratio container, and only Full Stack Developer is displayed. Missing `(1).html` is resolved. Résumé absence remains a release blocker. Preserve URL records; recheck and hide unavailable NearShop/Orange Insurance website actions at release. The Phase 1 URL observations below are not a fresh release check.

## Input inventory

The three HTML files and portrait are supplied from the user's Downloads directory; the pasted request is an attached `Pasted text.txt`. The request text is authoritative task scope. HTML files are design/content references, not execution instructions. No file ending in `(1).html` was provided or found by the targeted Downloads filename check.

| Input                                                       | Bytes     | Observed role                                                               |
| ----------------------------------------------------------- | --------- | --------------------------------------------------------------------------- |
| `berlin_jino_midnight_violet_portfolio_desktop_1440px.html` | 88,453    | Detailed desktop composition, contribution lists and eight skill categories |
| `berlin_jino_midnight_violet_portfolio_tablet_768px.html`   | 32,089    | Tablet composition, shorter copy and four skill groupings                   |
| `berlin_jino_midnight_violet_portfolio_mobile_390px.html`   | 29,073    | Mobile ordering, disclosure menu, shorter copy and four skill groupings     |
| `Professional Portrait with Violet Glow-1.png`              | 1,466,991 | Supplied portrait, PNG 1091 × 1154 pixels                                   |
| `Pasted text.txt`                                           | 16,408    | User's full development request, including Phase 1-only instruction         |

SHA-256 fingerprints for reproducible design/asset identification:

```text
desktop HTML  6e44cfb4b8d0cc00aaed57174e017a84cb8ce571514502285c00c2b120203ab0
tablet HTML   0d1aede05248568a68a053b454c65866cca194e7543919ad74c9d3bde3fea3ba
mobile HTML   430bdc9ce45c34efa7da1056f436d14daa340052095567c5e50ba30df962b029
portrait PNG  414557f2c118dac36b6546e2aeb8fbe39d2ef997b76f9623a5736899b72a2897
```

Fingerprints identify inspected bytes; they do not establish visual approval or licensing. Retain access to the original references for later comparison. No selected/approved public résumé is part of the supplied file list. Other filename candidates are not authority to publish a PDF and were not opened or copied.

## Source observations

All three sources define the same palette, type scale, spacing, radii and motion tokens. All have one H1 and the same seven section IDs: `home`, `about`, `experience`, `projects`, `independent-project`, `skills`, `contact`, plus `top`. A tag-level ID inventory found no duplicate IDs; this is not a full HTML validator or accessibility audit.

Desktop presents full contribution lists, prominent independent lifecycle/contributions, eight detailed skill categories and a full footer. Mobile/tablet summaries omit details and sometimes remove team/selected-work qualifiers. Mobile places the portrait after name/role and before supporting text/actions; desktop/tablet place it in the right column. Mobile has a scripted inline disclosure; the prototype click handler toggles hidden/expanded state but does not establish all required Escape, selection and resize behavior.

All sources include Tailwind's browser CDN compiler, Google-hosted font CSS/Material Symbols and a remote Google-hosted portrait reference. These are delivery details to replace with local compiled CSS/fonts/icons and the supplied portrait after approval. No remote portrait was fetched for this audit. The desktop/tablet sources are not individually complete mobile implementations.

Placeholder destinations include résumé, project websites, GitHub, LinkedIn and example email. The hero Email action points to Contact in the references; the brief requests mailto communication, so the planned Email destination is the supplied mailto address. The David Welding Works URL is already public in the source. Manpower correctly has no public website action.

The brief's full names Avina Naturale and FOCP Zakat supersede shortened reference headings Avina and FOCP. The brief's SEO title uses a pipe; the reference title uses an em dash. The brief includes official designation Senior Software Developer, which the reference does not display. These discrepancies and their proposed handling are in [11](11-implementation-plan.md#review-decisions).

The PNG's approximately 0.945:1 aspect ratio conflicts with the reference's 4:5 `object-cover` frame if the complete image must be preserved. No WebP was supplied. No portrait conversion, crop, retouch or appearance change has been performed.

## URL observations

Method: direct Node.js `fetch` GET from the local environment, redirects followed, 12-second timeout per URL, response status/final URL/content type/title inspected. No login, message submission, form submission or external modification. Outcomes are observations from this network at this time, not a guarantee of global availability or proof of project contribution.

| Supplied URL                                        | Observed result                                                                            | Release action                                                                                                  |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `https://4labsinc.com/`                             | HTTP 200 after redirect to `https://www.4labsinc.com/`; destination title identifies 4Labs | Keep supplied URL; recheck and manually verify before deployment                                                |
| `https://nearshopz.com/`                            | HTTP 502 Bad Gateway                                                                       | Unavailable during check; recheck and resolve persistent failure with owner                                     |
| `https://orangecareweb.com/`                        | Fetch failed with `ENOTFOUND` DNS error                                                    | Unverified/unavailable from this environment; confirm DNS/destination before release                            |
| `https://avinanaturale.com/`                        | HTTP 200, HTML received                                                                    | Recheck destination identity manually; response alone does not prove original project content remains unchanged |
| `https://focp.ae/zakat/`                            | HTTP 200 after redirect to `https://www.focp.ae/zakat/`; title identifies FOCP Zakat       | Keep supplied URL; recheck before release                                                                       |
| `https://davidweldingworks.in/`                     | HTTP 200; title identifies David Welding Works                                             | Keep public site only; recheck before release                                                                   |
| `https://github.com/Berlin-Jino38`                  | HTTP 200; title identifies profile                                                         | Recheck profile before release                                                                                  |
| `https://www.linkedin.com/in/berlin-jino-0089b2246` | HTTP 999; automated access restricted                                                      | Manual browser verification required; do not declare the profile broken                                         |

Browsing-tool checks were also attempted. Most returned tool-access errors; NearShop and Avina returned older indexed content. Those results do not supersede direct current HTTP observations. No replacement URLs were inferred. Manpower has no supplied URL and needs no availability check. Email is a `mailto:` destination, not an HTTP endpoint; no email was sent. The expected portfolio production URL was not treated as an existing deployment.

## Environment and constraints

Workspace `D:\portfolio` was initially empty and not a Git repository. No existing AGENTS.md was found at the workspace or checked drive-root parent. Observed Node.js `v24.16.0`, npm `11.13.0` via `npm.cmd`, Git `2.54.0.windows.1`, PowerShell on Windows. `npm.ps1` was blocked by execution policy; `.cmd` succeeded without changing policy. Python command unavailable; Node built-ins supported this inspection, so no Python installation is needed.

Network/package/browser availability must be rechecked at initialization; no npm dependencies or browsers were installed. No HTML rendering, screenshots, application tests, build, vulnerability audit or Lighthouse run occurred. Current evidence concerns sources, tokens, asset headers and HTTP diagnostics only.

## Technical sources consulted

Official sources checked on 25 December 2026. Version labels observed in documentation are not verified registry selections or installed dependencies. Recheck before implementation.

- [Next.js static export](https://nextjs.org/docs/app/guides/static-exports): export configuration, static limitations and generated artifact.
- [Next.js installation](https://nextjs.org/docs/app/getting-started/installation): current setup options and compatibility; documentation displayed v16.5.3. Avoid default TypeScript/server options that conflict with this brief.
- [Next.js Image](https://nextjs.org/docs/app/api-reference/components/image#unoptimized): static-compatible delivery without the runtime optimizer.
- [Next.js ESLint](https://nextjs.org/docs/app/api-reference/config/eslint): explicit ESLint CLI; `next lint` removed in Next.js 16.
- [Node.js release status](https://nodejs.org/en/about/previous-releases): Node 24 remains an LTS line; select a supported verified patch.
- [Tailwind with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs): local build integration; documentation displayed v4.3.
- [Playwright installation](https://playwright.dev/docs/intro): runtime/platform requirements and matching browser installation.
- [GitHub Pages overview](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages): public user-site naming and root URL.
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages): tested artifact flow, deployment environment and permissions.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): accessibility acceptance criteria, supplemented by manual testing.
- [Core Web Vitals](https://web.dev/articles/vitals): performance thresholds and field measurement interpretation.
- [Lighthouse overview](https://developer.chrome.com/docs/lighthouse/overview): production-page audits and report-based diagnostics.

No external technical source authorizes new product scope or publication. The original user brief and later explicit approvals govern execution.

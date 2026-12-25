# 08 — Testing strategy

Status: approved full-product test strategy plus historical Phase 1 results. Phase 2 initialization smoke/audit/build checks are recorded separately in [13](13-phase-2-initialization.md). Phase 3 executed a Chromium subset covering all seven widths, full content, navigation and assets; 14/14 results are in [14](14-phase-3-implementation.md). Remaining release/Firefox/WebKit/PDF/audit coverage below is not claimed as passed.

## Test environment and workflow

Use Playwright in JavaScript against the **production static export** served over local HTTP. The test server serves `out/`; it must not fall back to a running Next.js server or mask missing assets with a successful HTML response. A clean build, correct content type and asset-byte checks distinguish real assets from fallback pages.

Run Chromium, Firefox and WebKit where supported. Use a compatible Linux CI runner for the full cross-browser suite if Windows cannot run a required engine. Pin Playwright and install its matching browser binaries. See the [official installation/system requirements](https://playwright.dev/docs/intro). Record engine versions and platform for results; skipped checks remain skipped.

Keep deterministic local tests separate from live external availability checks. Assert exact external destinations/security attributes locally; run HTTP/browser destination checks as a documented release diagnostic. An unrelated external outage must be visible without making every routine content test flaky.

## Coverage and traceability

| Test                             | Checks and expected outcomes                                                                                                                                                                                                                                                                             | Requirement coverage    |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| T-01 Content and loading         | Main page responds, one H1, correct title, required sections, six professional projects, independent project, all approved skill items and content before hydration                                                                                                                                      | FR-01, 04, 06–08, 10–11 |
| T-02 Navigation                  | Desktop links, mobile trigger/disclosure states, hidden links unfocusable, keyboard activation, Escape/selection closure, focus return and resize cleanup                                                                                                                                                | FR-02–03                |
| T-03 Anchors and scrolling       | Every in-page destination exists once; Explore My Work reaches Projects; sticky header leaves heading visible; Back to Top works; reduced motion respected                                                                                                                                               | FR-02, 04, 13           |
| T-04 Résumé                      | Every action has the same local PDF; response succeeds and begins with `%PDF-`; correct MIME/usable PDF; Playwright download has expected filename; document opens for manual review                                                                                                                     | FR-05                   |
| T-05 Public links                | Exact supplied URL records; visible GitHub/LinkedIn/mailto/project destinations and secure attributes; no placeholders/Manpower website action; independent project public link only; NearShop/Orange Insurance actions hidden if still unavailable at release (D-06), with content/URL records retained | FR-04, 08–10, 12        |
| T-06 Responsive behavior         | Required widths; no document overflow (allow ≤1 px rounding); no overlapping/clipped text/actions; long URLs wrap; correct portrait proportions/order; menu and cards fit                                                                                                                                | FR-12, 14               |
| T-07 Accessibility               | axe WCAG A/AA including available 2.2 rules; manual Tab/Shift+Tab/Enter/Space/Escape; skip link; visible and unobscured focus; accessible names; zoom, contrast, reflow and screen-reader check                                                                                                          | FR-03, 13–14; NFR-03    |
| T-08 Visual comparison           | Same-browser reference and implementation screenshots at 390/768/1440; approved differences logged; additional screenshots at all required widths                                                                                                                                                        | FR-14; design baseline  |
| T-09 SEO                         | Exact title, description, canonical and social URLs; valid Person JSON-LD; one H1, alt text, local favicon/share image; valid absolute sitemap/robots reference                                                                                                                                          | FR-15; NFR-05           |
| T-10 Content and privacy review  | Team/independent ownership, correct project names, no Manpower GraphQL, no excluded skills/percentages, no phone/secrets/private project data; approved résumé and asset metadata review                                                                                                                 | FR-06–11; NFR-06        |
| T-11 Runtime and asset integrity | No unexpected console errors/page exceptions; no failed local font/CSS/JS/image/PDF requests; no unapproved third-party requests; verify image decoding and font loading                                                                                                                                 | FR-16; NFR-04, 07       |
| T-12 Production compatibility    | Clean locked install, lint/format/build, inspect `out/index.html`, `404.html`, `_next/`, images/fonts/PDF/icon/robots/sitemap; static HTTP preview; no runtime optimization/API dependency                                                                                                               | FR-01, 15–16; NFR-01    |
| T-13 Release and live checks     | Reviewed artifact deployed only after authorization; production HTTPS and root paths; assets/download/anchors/social/SEO/404; live URL checks and actual audit results recorded                                                                                                                          | FR-16; NFR-07           |

T-04 may additionally test an honest unavailable state on a local preview while the PDF is absent. The production readiness check must still fail until an approved PDF exists; a skipped download check does not fulfill FR-05.

## Viewport and browser matrix

| Width × representative height | Layout focus                                         | Screenshot                  |
| ----------------------------- | ---------------------------------------------------- | --------------------------- |
| 320 × 812                     | Minimum width, menu, long labels, actions and reflow | Required                    |
| 375 × 812                     | Small mobile content and card wrapping               | Required                    |
| 390 × 844                     | Supplied mobile composition                          | Required, compare reference |
| 768 × 1024                    | Tablet navigation and column fit                     | Required, compare reference |
| 1024 × 768                    | Laptop/desktop transitions                           | Required                    |
| 1440 × 1000                   | Supplied desktop hierarchy and spacing               | Required, compare reference |
| 1920 × 1080                   | Maximum container width and large-screen balance     | Required                    |

Plan all seven widths in each supported engine for core loading, overflow and navigation. Run full functional coverage at desktop and mobile in each engine. Chromium provides consistent screenshot comparison baselines; capture other engine screenshots when a difference or defect warrants it. Add narrow checks around breakpoints, menu-open/closed states and reduced motion. Heights above are test fixtures, not fixed product dimensions.

## Accessibility and visual review

Use automated accessibility checks plus a manual keyboard and screen-reader pass, preferably NVDA on Windows and VoiceOver where available. Check full content with CSS/JavaScript delayed or unavailable, meaningful reading order, menu behavior, alt text and focus visibility. Document assistive technology and tested scope.

The provided HTML sources are not screenshot baselines yet. Render them with resolved fonts/styles in the same browser before comparison; do not silently approve a baseline generated from the implementation itself. If remote prototype assets cannot load, record the limitation and use approved local equivalents only for a documented comparison. Review the portrait fit and responsive content differences explicitly.

## Lighthouse and performance evidence

Run [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) on the served production export, mobile and desktop profiles, three runs each. Record Lighthouse/Chrome/Node versions, viewport/profile, throttling, URL, timestamp, category scores, median/range, LCP/CLS and relevant diagnostics. Retain HTML/JSON reports as local/CI artifacts outside Git and summarize results here. Target each category at 95+; investigate misses rather than relabeling them as successes.

Measure page requests, local image/font sizes, JavaScript and layout stability. Field Core Web Vitals and INP remain unavailable until suitable real-user data exists; do not add tracking to obtain them without approval.

## Planned commands after initialization

The future full-release sequence is locked install → lint → format check → production build → Playwright against static preview → Lighthouse → dependency review and manual release checks. Phase 2 has implemented the initialization commands in [README](../README.md#commands); actual scoped results are in [13](13-phase-2-initialization.md). On Windows use `npm.cmd`/`npx.cmd` and the pinned runtime. Lighthouse/axe and full-portfolio test coverage remain deferred; do not treat the foundation smoke as full release acceptance.

## Actual Phase 1 results

Inspection date: **25 December 2026**.

| Executed check                                   | Actual result                                                                                                                                                                                                                                                                       |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workspace and parent instructions                | Workspace initially empty; no existing project/AGENTS.md or Git repository found at checked workspace/parent locations                                                                                                                                                              |
| Brief inspection                                 | Read full UTF-8 pasted request; Phase 1-only gate identified                                                                                                                                                                                                                        |
| Input inspection                                 | Read three supplied HTML sources; extracted section/content/layout/theme/link/script data and SHA-256 fingerprints; read PNG header dimensions and fingerprint                                                                                                                      |
| Design comparison                                | Source tokens identical across all three files; detailed desktop content differs from abridged mobile/tablet content; no rendered/browser comparison run                                                                                                                            |
| Portrait                                         | PNG 1091 × 1154, 1,466,991 bytes; differs from expected WebP and 4:5 frame; no conversion or modification performed                                                                                                                                                                 |
| Résumé                                           | No explicitly supplied/approved public PDF. Filename candidates outside the attachment list were not opened, selected or copied; privacy/download checks pending                                                                                                                    |
| Token contrast                                   | Solid-color calculations recorded in [05](05-design-system.md#accessibility-observations); not an accessibility audit                                                                                                                                                               |
| External URLs                                    | Direct Node `fetch` GET with redirects and a 12-second timeout: five HTTP 200 results, NearShop 502, Orange DNS failure, LinkedIn 999. Details in [12](12-reference-audit.md#url-observations)                                                                                      |
| Environment                                      | Node `v24.16.0`, npm via `npm.cmd` `11.13.0`, Git `2.54.0.windows.1`; `npm.ps1` blocked by PowerShell execution policy; `.cmd` works                                                                                                                                                |
| Tool limitation                                  | Python command unavailable; Node built-ins used for source/asset inspection. No Python required for implementation                                                                                                                                                                  |
| Documentation validation                         | Passed using a one-off Node filesystem/link/content check: all 14 expected Markdown files, 45 local links/fragments, UTF-8 decoding, titles and balanced fenced blocks; all 16 functional IDs, 13 planned test IDs and seven viewport widths present; no unexpected workspace files |
| Input integrity recheck                          | All three HTML SHA-256 fingerprints and the portrait fingerprint still match the inspected inputs; originals unchanged                                                                                                                                                              |
| Application lint/build/tests                     | Not run: no application or package files, and development is not authorized                                                                                                                                                                                                         |
| Browser engines, screenshots, axe and Lighthouse | Not installed/run for this project; no scores or pass claims                                                                                                                                                                                                                        |
| Dependencies and vulnerability audit             | Not run: no dependencies or lock file                                                                                                                                                                                                                                               |
| Deployment/live-site verification                | Not run: publication not authorized                                                                                                                                                                                                                                                 |

Documentation checks validate the files and links, not the future website or an owner's design approval. Later test records must include command, environment/version, result, failures/fixes and artifact paths; do not overwrite a failed result without retaining the resolution context.

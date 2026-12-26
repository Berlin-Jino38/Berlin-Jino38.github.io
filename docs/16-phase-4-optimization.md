# 16 — Phase 4 optimization

Date: 26 December 2026. Phase 3 was approved and Phase 4 explicitly authorized by the owner's pasted request. Work stays on `development`, preserving the Midnight & Violet design, approved portfolio copy, static architecture and exact project dependency versions. Phase 5 and publication are not authorized.

## Review preview

Open **http://127.0.0.1:4173/**. The hidden local preview serves the production `out/` directory. Its identity is recorded in `.cache/phase4/preview-process.json`; logs are `preview.stdout.log` and `preview.stderr.log` in the same directory. Before future tests, verify that recorded PID's executable and command line still match this workspace's static server, then stop only that process. Playwright requires exclusive use of port 4173.

Full-page screenshots were regenerated at 320, 375, 390, 768, 1024, 1440 and 1920 px in `.cache/phase3/screenshots/`. The 390/768/1440 top screenshots and the responsive portrait/social image were visually inspected. Reports, screenshots, caches and PDF inspection material remain ignored by Git.

## Animation diagnosis and fixes

The old base CSS correctly left server-rendered content visible, but attaching `.is-revealed` later started a keyframe at `opacity: 0` with `animation-fill-mode: both`. A visible element could therefore disappear on hydration or observer delivery, then reappear. The negative observer margin and 12% intersection threshold delayed reveals until content was already visible; card stagger extended this delay. Completed animations also retained their final style/stacking effects. The observer already unobserved completed elements: repeatedly intersecting alone was not the confirmed primary cause.

The baseline browser reproduction delayed JavaScript requests by 600 ms and recorded the hero opacity changing from **1 to 0**. Evidence: `.cache/phase4/baseline-motion.json`. The final regression delays JavaScript and samples actual opacity across hydration, requiring every observed value to remain 1.

`PageInteractions` now:

- Batches initial position reads and never hides initially visible, already-passed or restored/deep-linked content. Hero content remains visible without an entrance animation.
- Arms only offscreen elements after creating a working observer. A positive 80 px bottom margin and zero threshold start reveals before entry into the viewport. Existing 360 ms opacity/10 px translate and 0/60/120 ms card staggering remain subtle.
- Marks a target complete once, unobserves it and ignores subsequent reveal attempts. Removes the animation class on completion, releasing retained animation effects. Scrolling back does not replay it.
- Keeps all base HTML visible without JavaScript, with a missing observer, or if reveal observer construction fails. Reduced motion immediately reveals pending elements and cancels movement.
- Caches section geometry, invalidating it on observed root/header size changes and window resize. Scroll frames use cached positions rather than measuring every section. Scroll spy retains its boundary dead band after settled scrolling, and programmatic smooth navigation holds the selected item.

The mobile menu formerly switched between opening/closing keyframes with fixed opacity endpoints. Reversing direction could restart at 0 or 1. It now uses CSS opacity/transform transitions and `@starting-style`, so interrupted transitions continue from the current visual state. Existing immediate `aria-expanded`, inert/hidden accessibility behavior, Escape/outside closure and final 200 ms removal remain. Reduced motion disables movement. Buttons, links and cards retain their existing restrained state transitions; no animation library was introduced.

## Résumé integration and owner clarification

The owner supplied the older PDF, then explicitly requested unchanged download integration after privacy/content issues were flagged, stating that updated content would follow and that none of the PDF's content should be used in the portfolio. This is a documented exception for this supplied PDF; it does not change approved portfolio wording or general privacy rules.

The file is copied unchanged to `public/documents/Berlin-Jino-Resume.pdf`. All three existing résumé actions use a same-origin anchor with `download="Berlin-Jino-Resume.pdf"`. The unavailable status is removed while the file is available. Header, hero and contact actions download successfully, including native download with JavaScript disabled. Static HTTP returns `application/pdf`, and response/download bytes equal the approved source. Source and public-file SHA-256 both equal `5b4a30c883802a206532578985f8c258bcb447ad537bea08dfc360a3efc73f4c`.

The one-page PDF rendered legibly during the initial review and has selectable text, an English language declaration and a structural tag tree. No embedded attachments or JavaScript were detected. This is a basic accessibility inspection, not a PDF/UA, screen-reader or reading-order conformance claim. The file was not edited. Private extraction/rendering outputs are confined to `.cache/phase4/resume-review/` and are not source assets. The isolated inspection tools were PDF.js `pdfjs-dist` 6.5.438 and `@napi-rs/canvas` 1.2.1; system Python/Poppler were unavailable. Replacing this temporary older résumé remains an owner follow-up.

## Completed static SEO and social image investigation

The owner approved **https://berlin-jino38.github.io/** as the intended production root origin. `src/lib/site.js` is the single configuration source; this authorizes SEO configuration only.

- Metadata API title: `Berlin Jino | Full Stack Developer & Software Engineer`. The visible role remains **Full Stack Developer**. The supplied description is used verbatim and its 3+ years/technology claims match the existing approved portfolio.
- Keywords, author, creator, publisher and indexing directives are retained. Canonical and Open Graph page URLs now use the approved origin.
- Open Graph and Twitter/X image metadata use the absolute production URL `https://berlin-jino38.github.io/images/berlin-jino-social.png`. OG includes PNG MIME type, 1200 × 630 dimensions and descriptive alt text; Twitter uses a large-image card and matching alt text. Old conditional root-relative head tags are removed, avoiding duplicate image tags.
- Existing favicon/PNG sizes and 180 px Apple touch icon remain intact and pass local asset/dimension checks.
- Person, ProfilePage and WebSite JSON-LD now include approved-origin page/image URLs, stable IDs and linked author references. Job title, skills and profile links still come only from approved portfolio data; no résumé facts are imported.
- Explicitly static `sitemap.js` emits only the canonical root page. No sections, PDF, 404 or invented routes appear. Static robots.txt references its absolute production sitemap URL.

The social artwork and `/images/berlin-jino-social.png` filename already existed correctly in the export. The confirmed configuration gap was the deliberately deferred origin: metadata supplied only a root-relative image path, and no canonical/OG URL established a production location. This phase supplies absolute URLs. Local requests return HTTP 200 with `image/png`, correct dimensions and a valid image; initial exported HTML contains exactly one OG and one Twitter image tag. The artwork was preserved and recompressed losslessly. This diagnoses the local configuration; it does **not** establish what an external crawler previously saw.

Actual production image responses, hosting MIME, indexing and external social-sharing previews remain pending separately approved deployment. No backend or dynamic image-generation endpoint was introduced.

Owner screenshot follow-up, 26 December 2026: the browser extension on port 3000 attempts the absolute production image URL above, which a direct read-only HTTP check confirmed returns **404 / text/html**. Both local development (3000) and exported preview (4173) serve the same image with **200 / image/png**, 536,203 bytes, and emit the intended absolute production metadata. The local asset is present; the extension's broken image is caused by the not-yet-published remote asset. View it locally at `http://127.0.0.1:3000/images/berlin-jino-social.png` or the equivalent 4173 URL. Keep production metadata unchanged; live sharing remains pending publication approval. No deployment was performed. Local evidence is `.cache/phase4/og-review.json`.

## Asset and rendering changes

The original approved lossless portrait master is unchanged. `scripts/optimize-responsive-assets.mjs` produces high-quality WebP delivery derivatives from it using proportional resize and quality 90, with no crop, retouch, face alteration or enlargement. This responds to the new responsive-image optimization request; the original pixel-identical conversion remains preserved. Integer output heights follow the source's natural ratio. Visual inspection confirmed the same framing/appearance. HTML reserves source width/height, and static `srcset`/`sizes` select the appropriate local file. React DOM emits a matching responsive preload with high fetch priority; the image loads eagerly and decodes asynchronously. No runtime `/_next/image` service is required.

| Asset                                | Before bytes |                                         After bytes |
| ------------------------------------ | -----------: | --------------------------------------------------: |
| Original 1091 × 1154 lossless master |      941,602 | 941,602 (retained, no longer requested by the hero) |
| 320 × 338 portrait                   |            — |                                               8,938 |
| 400 × 423 portrait                   |            — |                                              12,318 |
| 640 × 677 portrait                   |            — |                                              24,562 |
| 800 × 846 portrait                   |            — |                                              35,362 |
| 1091 × 1154 responsive portrait      |            — |                                              60,796 |
| 1200 × 630 social PNG                |      545,537 |                                             536,203 |
| Inter variable WOFF2                 |       48,368 |                                              48,368 |
| Space Grotesk variable WOFF2         |       22,288 |                                              22,288 |
| JetBrains Mono variable WOFF2        |       40,404 |                                              40,404 |

Social PNG recompression verifies identical decoded pixels before replacing the file. An initial candidate failed the pixel-equality guard and was rejected; explicit non-palette PNG encoding then passed. The final social image saves 9,334 bytes without visual changes. Responsive selection tests at mobile DPR 1/2 verify that exactly one matching preloaded portrait is requested, with different candidates selected and no duplicate master download.

All three local variable fonts are used, including above the fold. There are no unused alternate weights/styles to remove. Existing WOFF2, `font-display: swap`, preloading and Next font fallback adjustment are retained; approved typography is unchanged. Browser tests confirm three loaded local families and no external runtime requests.

Export-wide JavaScript changes from 595,834 to 596,315 raw bytes (186,094 to 186,276 gzip); CSS from 26,445 to 26,529 raw bytes (6,006 to 6,025 gzip). These totals include all exported chunks, not just files requested by the home page. The small increase pays for observer failure handling and improved interaction bookkeeping. Initial HTML changes from 145,550 to 147,871 bytes, including responsive preload/source selection and completed SEO. Fonts remain 111,060 bytes across the three used files; the export also retains original public font copies alongside Next's hashed copies, without duplicate browser requests. Evidence: `.cache/phase4/delivery-before.json`, `delivery-after.json` and `asset-sizes.json`.

The baseline Lighthouse finding was the oversized, non-high-priority portrait, alongside framework JavaScript unused-code/legacy-code opportunities. Server components and the two interaction islands are retained. There are no animation dependencies, unused new imports or speculative package removals. The measured delivery/animation fixes address the dominant image cost without changing framework versions or suppressing required code.

## Lighthouse methodology and measurements

Measurements use the built static export at `http://127.0.0.1:4173/`, served by the same pinned `serve` package. No development server is used. Tooling is isolated in ignored `.cache/phase4/tools/`: Lighthouse **13.9.1**, with the existing bundled Chromium **161.0.0.0**, pinned Node **24.24.0** and npm **11.21.3**. Project dependencies and `package-lock.json` are unchanged.

The local runner `.cache/phase4/lighthouse.mjs` follows the [Lighthouse programmatic API](https://github.com/GoogleChrome/lighthouse/blob/main/docs/readme.md) and uses the standard mobile defaults and standard desktop configuration. Each stage alternates mobile/desktop for three runs per profile, with the same browser, server, default simulated throttling/cache reset and audit categories. No score-driven exclusion, reduced-motion override or artificial throttling adjustment is applied. Browser tests/builds do not run alongside measured audits. Lab runs on a Windows host are not field data or production-network results.

Before/after JSON and HTML reports are under `.cache/phase4/lighthouse-before/` and `lighthouse-after/`, with complete config settings in each stage's `summary.json`. Logs are `.cache/phase4/lighthouse-before.log` and `lighthouse-after.log`.

| Median metric  | Mobile before | Mobile after | Desktop before | Desktop after | Requested target |
| -------------- | ------------: | -----------: | -------------: | ------------: | ---------------- |
| Performance    |            70 |       **99** |             97 |       **100** | ≥95              |
| Accessibility  |           100 |      **100** |            100 |       **100** | ≥95              |
| Best Practices |           100 |      **100** |            100 |       **100** | ≥95              |
| SEO            |           100 |      **100** |            100 |       **100** | ≥95              |
| LCP            |       6.632 s |  **1.756 s** |        1.225 s |   **0.327 s** | ≤2.5 s           |
| CLS            |             0 |        **0** |              0 |         **0** | ≤0.1             |
| TBT            |        335 ms | **114.5 ms** |           0 ms |      **0 ms** | ≤200 ms          |
| FCP            |       0.961 s |      0.931 s |        0.265 s |       0.267 s | Diagnostic       |
| Speed Index    |       1.830 s |      1.484 s |        0.451 s |       0.473 s | Diagnostic       |

Each cell is the median of that metric independently. All requested after-optimization targets pass; accessibility, best practices and SEO score 100 in every before/after run. No runtime errors or Lighthouse run warnings occurred.

| Stage/profile  | Performance runs 1 / 2 / 3 | LCP seconds 1 / 2 / 3 | TBT ms 1 / 2 / 3      | CLS all runs |
| -------------- | -------------------------- | --------------------- | --------------------- | ------------ |
| Before mobile  | 68 / 74 / 70               | 6.632 / 6.626 / 6.637 | 390 / 196 / 335       | 0            |
| After mobile   | 99 / 99 / 99               | 1.777 / 1.756 / 1.751 | 131.6 / 114.5 / 107.5 | 0            |
| Before desktop | 97 / 97 / 97               | 1.225 / 1.235 / 1.224 | 0 / 10 / 0            | 0            |
| After desktop  | 100 / 100 / 100            | 0.327 / 0.327 / 0.328 | 0 / 0 / 0             | 0            |

Reproduction commands are `node .cache/phase4/lighthouse.mjs before` and `node .cache/phase4/lighthouse.mjs after`, with the appropriate baseline or optimized export already built and served. The runner and pinned audit-tool package/lock files are retained locally in the ignored Phase 4 cache. Repeating the baseline requires the prior source/export; running `before` against today's output would not recreate historical evidence.

## Executed regression evidence

Commands select the existing portable runtime using `$env:PATH = "$PWD\.cache\runtime\node-v24.24.0-win-x64;$env:PATH"` and disable Next telemetry. No reinitialization, runtime upgrade or project dependency installation was performed. The framework's upgrade/feedback/agent-rule helpers remain disabled.

| Check                                          | Actual result                                                                                                                                                                                              |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm.cmd run build` before and after           | Both static exports passed; final routes `/`, `/_not-found`, `/robots.txt`, `/sitemap.xml`                                                                                                                 |
| `npm.cmd run lint`                             | Passed, zero warnings                                                                                                                                                                                      |
| `npm.cmd run format:check`                     | Passed, all matched files use Prettier formatting                                                                                                                                                          |
| `npm.cmd run test:e2e:chromium -- --workers=2` | **31 passed in 58.0 seconds**, zero retries, against a fresh static server                                                                                                                                 |
| All seven widths                               | Passed complete content, no horizontal overflow beyond 1 px tolerance, no out-of-bounds controls/text/images or overlapping cards; screenshots regenerated                                                 |
| Keyboard/accessibility                         | Passed skip link, visible focus, semantic section destinations, accessible menu, Escape/selection/resize, reduced motion; Lighthouse accessibility results below                                           |
| Motion                                         | Passed delayed-hydration visible hero, once-only reveals, completed animation cleanup, absent/failed reveal observer fallback, live reduced-motion change, menu transitions and immediate inert/aria state |
| Navigation                                     | Passed clean path/query/history, native no-JavaScript anchor fallback, smooth selected-item hold, scroll spy first/last/independent mapping and boundary stability                                         |
| Résumé                                         | Passed exact bytes, PDF signature/MIME, all three real download actions and no-JavaScript download                                                                                                         |
| Metadata/assets                                | Passed production canonical/OG/Twitter/author/keywords, initial HTML image tags, JSON-LD fields/references, local favicon/Apple/social files, robots and root-only sitemap                                 |
| Console/network                                | Passed normal portfolio load without console/page errors, failed/HTTP asset requests or external runtime requests; missing asset remains a real 404                                                        |
| `npm.cmd audit --json --offline=false`         | Passed, **0 vulnerabilities** across all severities in the existing project dependency tree                                                                                                                |

The first suite attempt had 28 passes and three failures in the newly added tests: frame sampling ended before its first frame, the failure stub broke the framework's own observer, and the contact alignment assertion ignored document-bottom scroll clamping. The tests were corrected to wait for frame samples, fail only the reveal observer and use an unclamped intermediate destination. No product bug was hidden by these corrections; all 23 existing tests passed in both runs. Initial traces/report are retained in `.cache/phase4/first-test-attempt/`; final report is `playwright-report/index.html`, and logs are `chromium-first.log` / `chromium-final.log` under the Phase 4 cache.

The first sandboxed build hit `spawn EPERM`; the same build passed with approved worker-process access. Initial registry queries were blocked by cache-only network settings and succeeded with approved registry access. Audit tools were installed only in the ignored cache. A PowerShell UTF-16 audit-log parsing issue was corrected by converting the saved JSON to UTF-8; npm audit itself exited 0. No browser dependency validation was bypassed. Routine color-environment warnings do not represent browser errors.

## Remaining limits and handoff

- This temporarily approved older résumé should be replaced when the owner supplies the updated PDF; do not import its claims into the portfolio.
- Firefox launch timeout and WebKit missing-host-library validation remain unchanged from [13](13-phase-2-initialization.md). These engines were not rerun; supported-host verification belongs to Phase 5.
- Full screen-reader/WCAG/PDF accessibility certification, comprehensive release testing and release-time external destination checks are not claimed. LinkedIn still needs manual verification.
- Actual deployed canonical/image/sitemap responses and external sharing previews remain pending deployment.
- Phase 5, remote creation, pushes and public deployment require explicit authorization. No such actions were performed.

## Final review and Git state

Final explicit ESLint and Prettier checks passed. Reused documentation validation passed **19 Markdown files and 137 local links/fragments**, with no missing targets, encoding errors or unbalanced fences. Commands: `node .cache/phase4/check-docs.mjs` and `git diff --check`, both successful. Evidence: `.cache/phase4/documentation-check.json`, `lint-final.log` and `format-check.log`.

The restored persistent preview returned HTTP 200 for `/`, the 50,684-byte PDF, the PNG, robots.txt and sitemap.xml, with the expected HTML/PDF/PNG/plain-text/XML MIME types. Evidence: `.cache/phase4/preview-http.json`. The recorded preview process is the pinned Node executable serving only this workspace's `out/` on loopback port 4173.

Git remains on **development**, based on existing commit `e88e97b` (`feat: refine portfolio navigation and SEO foundation`). The final working tree has **18 modified tracked files and 10 new files**, with nothing staged. New files are this report, the explicitly approved PDF, five responsive WebPs, the responsive asset script, static sitemap route and focused regression tests. Modified files cover authorization/docs, social recompression, motion/portrait/download/SEO implementation and updated existing assertions. No new commit was made. `package.json`, `package-lock.json`, Next/Playwright configuration and the approved lossless portrait master are unchanged.

Reviewed source changes contain no newly exposed phone text or confidential project details; the supplied unchanged PDF is the owner's explicit exception. Dependency/runtime files, private inspection outputs, build output, screenshots and test/audit logs are ignored. No remote is configured, and no remote creation, push, deployment or Phase 5 comprehensive testing occurred. **Phase 4 is complete for owner review; stop here.**

# 11 — Implementation plan

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original résumé is withheld pending an approved replacement. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Status: Initial production deployment and all ten manual production checks are reported complete. Post-launch refinements are prepared on development; this updated version has not been deployed. See [19](19-phase-7-production-deployment.md) for historical results, current validation and remaining verification.

## Review decisions

| ID   | Approved decision — 25 December 2026                                                                                                                  | Effect                                                                                                                                            |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-01 | Desktop HTML is authoritative for design and detailed content; tablet/mobile references guide responsive layouts.                                     | Missing `(1).html` filename is resolved and is no longer a blocker.                                                                               |
| D-02 | Preserve complete approved content across every device; adapt layout without removing important information.                                          | Detailed desktop/brief content governs all viewport sizes. No abridged claim may remove team or selected-contribution qualifiers.                 |
| D-03 | Convert the supplied portrait to optimized WebP, preserving natural aspect ratio, facial appearance and proportions; adapt its container accordingly. | Natural-ratio container supersedes the proposed fixed 4:5 containment. Use lossless format conversion without cropping, stretching or retouching. |
| D-04 | Display Full Stack Developer only; do not add a Senior Software Developer designation label.                                                          | No secondary official-designation text in the portfolio UI.                                                                                       |
| D-05 | Continue development without a résumé; owner will provide an approved PDF later.                                                                      | No candidate PDF is selected or published. Missing approved PDF remains a release blocker, not an initialization blocker.                         |
| D-06 | Professional project URL policy is superseded by confidentiality remediation: no project URL records or external actions.                             | Preserve general contributions and technology stacks.                                                                                             |

These decisions were approved, not pending questions. D-06 is amended by the later owner instruction below. Phase 2 approval covered initialization; the owner subsequently approved Phase 2 and authorized Phase 3 and its refinements.

### Phase 3 refinement amendment — completed 26 December 2026

| ID   | Owner instruction and implementation                                                                                                                                                                                                                                                         |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-01 | Display Berlin Jino without a trailing decorative dot, including separate styled elements.                                                                                                                                                                                                   |
| R-02 | Required scroll spy for desktop/mobile, one violet active item, sticky-header offset, first/last handling and stable boundaries; Projects includes the independent project.                                                                                                                  |
| R-03 | Enhanced section navigation keeps path/query/history clean, scrolls smoothly, focuses destinations and closes mobile selection; preserve href/IDs for native no-JavaScript fallback.                                                                                                         |
| R-04 | Historical project-link corrections are superseded by the current confidentiality policy. Use the six approved business-domain titles and generic identifiers, with no professional project URLs/actions.                                                                                    |
| R-05 | Implement local BJ/browser/Apple assets, 1200 × 630 social image, Metadata API fields, static robots and accurate Person/WebSite/ProfilePage JSON-LD. Keep production URL null; defer canonical, absolute sharing/data URLs, sitemap and robots sitemap reference until deployment approval. |
| R-06 | Add one-time native/CSS reveals, restrained card staggering and interactive/menu transitions; respect reduced motion and keep no-JavaScript content visible. Preserve stack/design and stop before Phase 4.                                                                                  |

These refinements are implemented and verified in [15](15-phase-3-refinements.md), with 23 Chromium tests passed. No new dependency or configuration upgrade was introduced.

## Recorded minor engineering decisions

| Decision                                                           | Reason / consequence                                                                                                           |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Keep education/location inside About                               | Matches all references while satisfying the brief's conceptual section list.                                                   |
| Prefer Node 24 LTS and npm                                         | Existing installed Node line is supported; avoids unnecessary runtime replacement. Recheck patch/security status before setup. |
| Revalidate and pin package versions in Phase 2                     | “Latest stable compatible” is time-sensitive; no dependency or lock file is fabricated during planning.                        |
| Use Tailwind v4-compatible local compilation                       | Retains visual tokens and avoids shipping a browser CDN compiler. Must verify legacy token/utility translation.                |
| Preserve JetBrains Mono for reference labels                       | The supplied themes use it consistently; preserves typography beyond the brief's two main families.                            |
| Use native anchors and a small inline menu disclosure              | Required interactions without new routing/state dependencies or modal behavior.                                                |
| Centralize origin with no base path for user-site repository       | Expected production is the account root URL, not a project subpath. Revisit if destination changes.                            |
| Use brief's exact SEO title, full project names and supplied links | Corrects placeholders and abbreviated names without editorial redesign.                                                        |
| Do not copy assets or initialize Git during Phase 1                | Keeps the current work within the documentation-only instruction and avoids accidental inclusion of private files.             |

## Phase 1 — Analysis and documentation

| Task                                                                          | Status / evidence                                                                                                                                                                  |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Read brief and inspect workspace                                              | Complete; empty workspace, Phase 1-only instruction identified                                                                                                                     |
| Inspect three HTML sources and supplied portrait                              | Complete; fingerprints, tokens, sections, copy and asset properties in [12](12-reference-audit.md)                                                                                 |
| Identify missing assets, discrepancies and constraints                        | Complete; decisions above and release blockers below                                                                                                                               |
| Check supplied public destinations                                            | Complete as point-in-time diagnostics; failures/restriction unresolved                                                                                                             |
| Check technical guidance and environment                                      | Complete; supported static architecture and source links documented; no packages installed                                                                                         |
| Create eleven requested docs, README and AGENTS.md                            | Complete, plus reference audit; actual checks recorded in [08](08-testing-strategy.md#actual-phase-1-results)                                                                      |
| Validate document links, required coverage and absence of application changes | Complete: 14 Markdown files, 45 local links/fragments, 16 functional IDs, 13 planned test IDs, seven viewport widths; no unexpected workspace files; source fingerprints unchanged |
| Obtain owner review and development approval                                  | Complete: documentation/architecture/plan approved; Phase 2 only authorized on 25 December 2026                                                                                    |

## Phase 2 — Project initialization

1. Record authorized scope, approved reference decisions and remaining dependencies.
2. Initialize local Git with main/development branches, preserving all documentation and user changes. Add ignore rules before staging anything. Do not create a remote or push.
3. Resolve current stable Next.js/React/Tailwind/tool versions, Node patch, peer support, licenses and security advisories. Record exact versions.
4. Initialize JavaScript App Router with `src/`, Tailwind, explicit ESLint/Prettier and npm lock file. Preserve AGENTS.md; reject TypeScript/experimental/server defaults incompatible with scope.
5. Configure static export, local preview, formatting/lint scripts, build-time metadata paths and Playwright JavaScript setup.
6. Establish data/component directories and approved asset handling, without adding unapproved/private files.

Exit evidence: clean locked installation, documented exact versions/security review, minimal static export, dev/preview startup, lint/format and browser smoke results, main/development branches and final status. Report actual failures or limitations.

Completion: the initialization requirements are fulfilled; exact versions, configuration, folder tree, validation commands/results, known browser limitations, security audits and local Git evidence are in [13](13-phase-2-initialization.md). Chromium provides the successful minimal smoke test. The full three-engine attempt had Firefox/WebKit launch failures, retained as outstanding platform checks. Phase 3 UI and publication had not started at that point.

## Phase 3 — Implementation, completed

Implement content modules and shared primitives first, then header/mobile disclosure, hero, About/education/location, experience, six professional project cards, prominent independent project, skills, contact and footer. Preserve contribution accuracy and approved order. Integrate portrait only using approved fit. Integrate the résumé only after explicit selection/privacy review; use no active broken action meanwhile.

Check reference compositions at 390/768/1440 during development and adapt the other required widths. Establish visible focus, skip navigation, anchor offsets, menu keyboard behavior and reduced-motion support as part of the components. No backend, runtime APIs or tracking.

Completion: all approved content/sections and refinements implemented; 23 Chromium tests passed across seven widths; local assets and scoped privacy checks passed. Current preview, SEO/motion details and screenshots are in [15](15-phase-3-refinements.md); [14](14-phase-3-implementation.md) retains the initial 14-test history. Résumé remains unavailable, E-commerce Platform has no external action, Insurance Platform uses its verified replacement, and Firefox/WebKit remain open.

## Phase 4 — Optimization

Measure the current static export before changes, then optimize demonstrated issues. Run three Lighthouse measurements for each mobile/desktop default profile before and after; report medians against the requested 95+ scores, LCP ≤2.5s, CLS ≤0.1 and TBT ≤200ms. Investigate reveal/card flicker, retain once-only animation, reduced motion, visible no-JavaScript content, stable scroll spy and clean URLs. Generate responsive portrait WebPs without cropping or retouching, review fonts/client bundles and preserve design and stack versions.

The owner approved `https://berlin-jino38.github.io/` as the intended production origin for centralized canonical, Open Graph/Twitter, structured data, robots and single-page sitemap configuration. Verify local image export/MIME/dimensions and initial HTML; external sharing remains pending deployment.

The supplied résumé was reviewed for readability, basic PDF accessibility and privacy. After being informed of personal information and outdated wording/metadata, the owner explicitly directed unchanged download integration and prohibited taking any portfolio content from it; an updated PDF will follow. This supersedes D-05 for this one file only. Verify byte identity, download behavior and static export.

Run lint, format, production export, the existing Chromium suite plus focused motion/download/SEO regressions, all seven widths, asset/console checks and npm audit. Retain Firefox/WebKit host limitations for Phase 5. Record commands, actual results, asset sizes, Git status and remaining blockers in [16](16-phase-4-optimization.md), restore the local preview and stop for review.

Completion: production export, lint, 31 Chromium tests, all seven widths, scoped accessibility/SEO/asset/download checks and 12 Lighthouse runs passed. Mobile/desktop performance medians improved 70/97 → 99/100; LCP, CLS and TBT meet targets. The supplied older PDF is downloadable unchanged under the owner's explicit exception. Production-origin SEO is complete locally; external sharing and supported-host Firefox/WebKit remain pending. Exact evidence and local preview are in [16](16-phase-4-optimization.md).

## Phase 5 — Testing

Execute [08](08-testing-strategy.md) against the final production export, reusing existing scripts/configurations/suites and Phase 4 evidence. Cover all tests, seven widths, navigation/motion, keyboard/reduced motion, axe, approved résumé/PDF integrity, links/content/SEO/assets, runtime errors, security/privacy and static Pages compatibility. Attempt Firefox/WebKit on a supported available host without repeated identical launch failures; defer unresolved engine validation to CI during Phase 6. Reuse Phase 4 Lighthouse measurements if no performance-affecting changes occur.

Fix confirmed defects only; no redesign/refactoring/features or stack upgrades. Record actual commands/results, fixes and limitations in [17](17-phase-5-testing.md), with detailed reports ignored locally. The supplied unchanged résumé is explicitly approved; validate its recorded hash rather than importing its content. E-commerce Platform never has a website action; recheck Insurance Platform's approved replacement and other displayed destinations. Production OG previews/live-origin validation remain pending deployment.

Completion: all 99 final tests pass across three engines, all seven sizes pass, axe has zero violations in ten states, and the approved PDF/SEO/assets/security checks pass. Both accessible-name and Firefox scroll-spy defects are fixed. Lighthouse confirmation medians meet targets; initial misses and host variance are retained. Exact commands, browser-host resolution and manual/live limits are in [17](17-phase-5-testing.md). No workflow/remote/push/deployment is authorized.

## Phase 6 — Release preparation

Prepare GitHub Actions validation/deployment workflow and document current reviewed action pins. Test workflow logic as far as possible locally without publication. Review intended public files/history, content, résumé, assets and licenses. Verify root-path deployment assumptions. Prepare a reviewable release candidate with commit/artifact identity, screenshots, test/audit results and exact proposed remote/push/deploy actions.

Completion: manually gated Pages workflow prepared with exact Node/npm and immutable action pins; local actionlint, shell/permission/authorization, artifact/404/SEO and public-candidate checks recorded in [18](18-phase-6-release-preparation.md). Approved application/evidence and supplied PDF remain unchanged. The reviewable candidate stays on development. Main is not merged; no remote, push, deployment or Phase 7 execution occurs. Stop for explicit deployment approval and outstanding manual/settings review.

## Phase 7 — Production deployment and post-launch refinements

The owner reports successful initial GitHub Pages deployment and all ten manual production checks complete. Post-launch work adds the designated contact number, main-push deployment after validation, public documentation cleanup and final reporting. Preserve historical test evidence, document new checks separately and do not describe the changed version as deployed. See [19](19-phase-7-production-deployment.md).

## Risks and release blockers

| Risk/blocker                                   | Owner               | Mitigation / closure evidence                                                                                             |
| ---------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Reference/content/portrait/title decisions     | Owner + implementer | Resolved by approved D-01–D-04; implement and verify within the authorized future phase                                   |
| Withheld résumé                                | Owner               | Original PDF preserved privately; no public PDF or download action pending separately reviewed replacement.               |
| Project outages and profile restriction        | Implementer         | Recheck before release; apply approved D-06 fallback for E-commerce Platform/Insurance Platform; manually verify LinkedIn |
| Legacy prototype utilities vs current Tailwind | Implementer         | Explicit token mapping and same-browser visual comparison                                                                 |
| Narrow tablet header/long contact labels       | Implementer         | Test 768 px and breakpoint-adjacent widths; adjust within approved composition                                            |
| Local browser/platform limits                  | Implementer         | Use compatible CI for required engines; retain truthful skipped/pending results                                           |
| Scores below targets                           | Implementer         | Audit production export, fix measured causes, report actual limits                                                        |
| Public privacy exposure                        | Owner + implementer | Review selected assets, source, docs, metadata and history before any push                                                |
| Deployment without consent                     | Implementer         | Separate release gate and restricted workflow; no current external mutations                                              |

## Definition of completion

The initial delivery is reported deployed and manually verified. Each later version is complete only after accurate content, accessible responsive behavior, static build, tests, privacy review, approved publication and live verification. Historical design decisions and phase evidence remain above; current post-launch results and limits are in [19](19-phase-7-production-deployment.md).

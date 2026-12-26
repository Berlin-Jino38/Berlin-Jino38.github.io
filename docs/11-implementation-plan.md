# 11 — Implementation plan

Status: Phase 2 approved and **Phase 3 UI implementation plus owner-requested refinements complete** as of 26 December 2026. Development is active; main remains the initialization baseline. **Phase 4 is not authorized.** No remote creation, push or deployment. See [current refinements and 23-test evidence](15-phase-3-refinements.md) and the [initial UI record](14-phase-3-implementation.md), retaining Firefox/WebKit and résumé blockers.

## Review decisions

| ID   | Approved decision — 25 December 2026                                                                                                                                                    | Effect                                                                                                                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-01 | Desktop HTML is authoritative for design and detailed content; tablet/mobile references guide responsive layouts.                                                                       | Missing `(1).html` filename is resolved and is no longer a blocker.                                                                                     |
| D-02 | Preserve complete approved content across every device; adapt layout without removing important information.                                                                            | Detailed desktop/brief content governs all viewport sizes. No abridged claim may remove team or selected-contribution qualifiers.                       |
| D-03 | Convert the supplied portrait to optimized WebP, preserving natural aspect ratio, facial appearance and proportions; adapt its container accordingly.                                   | Natural-ratio container supersedes the proposed fixed 4:5 containment. Use lossless format conversion without cropping, stretching or retouching.       |
| D-04 | Display Full Stack Developer only; do not add a Senior Software Developer designation label.                                                                                            | No secondary official-designation text in the portfolio UI.                                                                                             |
| D-05 | Continue development without a résumé; owner will provide an approved PDF later.                                                                                                        | No candidate PDF is selected or published. Missing approved PDF remains a release blocker, not an initialization blocker.                               |
| D-06 | Preserve supplied URLs in content records and recheck before release. If NearShop/Orange Insurance remain unavailable, hide their Visit Website buttons and retain project information. | Approved fallback resolves the presentation decision; validate visibility against the recorded release check. LinkedIn still needs manual verification. |

These decisions were approved, not pending questions. D-06 is amended by the later owner instruction below. Phase 2 approval covered initialization; the owner subsequently approved Phase 2 and authorized Phase 3 and its refinements.

### Phase 3 refinement amendment — completed 26 December 2026

| ID   | Owner instruction and implementation                                                                                                                                                                                                                                                         |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-01 | Display Berlin Jino without a trailing decorative dot, including separate styled elements.                                                                                                                                                                                                   |
| R-02 | Required scroll spy for desktop/mobile, one violet active item, sticky-header offset, first/last handling and stable boundaries; Projects includes the independent project.                                                                                                                  |
| R-03 | Enhanced section navigation keeps path/query/history clean, scrolls smoothly, focuses destinations and closes mobile selection; preserve href/IDs for native no-JavaScript fallback.                                                                                                         |
| R-04 | Replace Orange Insurance URL with https://orangecareplus.com/ and verify identity/availability. NearShop has no external action regardless of availability. Avina Naturale is Business Website; FOCP Zakat is Donation Website. Preserve all contributions and other URLs.                   |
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

## Phase 2 — Project initialization, authorized

1. Record authorized scope, approved reference decisions and remaining dependencies.
2. Initialize local Git with main/development branches, preserving all documentation and user changes. Add ignore rules before staging anything. Do not create a remote or push.
3. Resolve current stable Next.js/React/Tailwind/tool versions, Node patch, peer support, licenses and security advisories. Record exact versions.
4. Initialize JavaScript App Router with `src/`, Tailwind, explicit ESLint/Prettier and npm lock file. Preserve AGENTS.md; reject TypeScript/experimental/server defaults incompatible with scope.
5. Configure static export, local preview, formatting/lint scripts, build-time metadata paths and Playwright JavaScript setup.
6. Establish data/component directories and approved asset handling, without adding unapproved/private files.

Exit evidence: clean locked installation, documented exact versions/security review, minimal static export, dev/preview startup, lint/format and browser smoke results, main/development branches and final status. Report actual failures or limitations. Stop at the Phase 2 exit; Phase 3 requires explicit approval.

Completion: the initialization requirements are fulfilled; exact versions, configuration, folder tree, validation commands/results, known browser limitations, security audits and local Git evidence are in [13](13-phase-2-initialization.md). Chromium provides the successful minimal smoke test. The full three-engine attempt had Firefox/WebKit launch failures, retained as outstanding platform checks. No Phase 3 UI or publication work has started.

## Phase 3 — Implementation, approved and completed

Implement content modules and shared primitives first, then header/mobile disclosure, hero, About/education/location, experience, six professional project cards, prominent independent project, skills, contact and footer. Preserve contribution accuracy and approved order. Integrate portrait only using approved fit. Integrate the résumé only after explicit selection/privacy review; use no active broken action meanwhile.

Check reference compositions at 390/768/1440 during development and adapt the other required widths. Establish visible focus, skip navigation, anchor offsets, menu keyboard behavior and reduced-motion support as part of the components. No backend, runtime APIs or tracking.

Completion: all approved content/sections and refinements implemented; 23 Chromium tests passed across seven widths; local assets and scoped privacy checks passed. Current preview, SEO/motion details and screenshots are in [15](15-phase-3-refinements.md); [14](14-phase-3-implementation.md) retains the initial 14-test history. Résumé remains unavailable, NearShop has no external action, Orange uses its verified replacement, and Firefox/WebKit remain open. Stop for Phase 4 approval.

## Phase 4 — Optimization

Measure delivery/performance and accessibility on the refined static export, review client boundaries/requests and verify layout stability/export paths. Local fonts/icons/social assets, URL-independent metadata, JSON-LD and robots foundation are already complete. Production canonical/absolute sharing/data URLs and sitemap integration remain conditional on approved deployment configuration. Review dependencies/privacy and essential control contrast. Investigate actual measurements rather than adding speculative optimization packages.

Exit evidence: production export works through a static server, no runtime optimization/server dependency, local assets/metadata present and pre-release privacy review complete for included inputs.

## Phase 5 — Testing

Execute [08](08-testing-strategy.md): explicit lint/format/build, all meaningful functional tests, required widths, three browser engines where supported, asset/console checks, accessibility automation/manual checks, visual comparison and production Lighthouse audits. Capture screenshots/reports outside Git. Repeat external URL checks with manual destination validation.

Fix defects and rerun affected checks; broaden reruns when a fix changes shared behavior. Record actual commands, versions, measurements, unsupported/skipped cases and remaining failures. Résumé absence cannot be waived by a passing local-preview unavailable-state test.

Exit evidence: required checks pass or unresolved failures are explicitly reviewed; target scores are measured, not assumed. An approved résumé remains mandatory for release. Recheck project URLs; apply D-06 to hide NearShop/Orange Insurance website actions if still unavailable and verify retained content/records.

## Phase 6 — Release preparation

Prepare GitHub Actions validation/deployment workflow and document current reviewed action pins. Test workflow logic as far as possible locally without publication. Review intended public files/history, content, résumé, assets and licenses. Verify root-path deployment assumptions. Prepare a reviewable release candidate with commit/artifact identity, screenshots, test/audit results and exact proposed remote/push/deploy actions.

Exit evidence: candidate ready for owner approval; no remote creation, push or public release performed implicitly.

## Phase 7 — Deployment, separately authorized

After explicit authorization, create or integrate the approved remote repository, push reviewed commits, configure Pages/Actions/environment protections, deploy the tested `out/` artifact and verify the live site. Record deployment identity, live checks and rollback reference. Obtain approval for any future standing automatic-publication policy.

## Risks and release blockers

| Risk/blocker                                   | Owner               | Mitigation / closure evidence                                                                                |
| ---------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------ |
| Reference/content/portrait/title decisions     | Owner + implementer | Resolved by approved D-01–D-04; implement and verify within the authorized future phase                      |
| No approved résumé                             | Owner               | Explicit public selection, privacy review, successful PDF open/download checks                               |
| Project outages and profile restriction        | Implementer         | Recheck before release; apply approved D-06 fallback for NearShop/Orange Insurance; manually verify LinkedIn |
| Legacy prototype utilities vs current Tailwind | Implementer         | Explicit token mapping and same-browser visual comparison                                                    |
| Narrow tablet header/long contact labels       | Implementer         | Test 768 px and breakpoint-adjacent widths; adjust within approved composition                               |
| Local browser/platform limits                  | Implementer         | Use compatible CI for required engines; retain truthful skipped/pending results                              |
| Scores below targets                           | Implementer         | Audit production export, fix measured causes, report actual limits                                           |
| Public privacy exposure                        | Owner + implementer | Review selected assets, source, docs, metadata and history before any push                                   |
| Deployment without consent                     | Implementer         | Separate release gate and restricted workflow; no current external mutations                                 |

## Definition of completion and approval record

Phase 1 documentation and input analysis are complete and were explicitly approved on 25 December 2026. Phase 2 completion is recorded in [13](13-phase-2-initialization.md), including executed checks and limitations.

The full project is complete only when the approved design/content, responsive behavior, verified links/résumé, static production build, executed tests/audits, documentation, privacy review, approved deployment and live verification satisfy the brief. No later-phase completion is claimed.

Approval record: on 25 December 2026 the user approved Phase 1 documentation, architecture, plan and D-01–D-06, with the natural-ratio portrait container and no secondary designation label. The user authorized Phase 2 initialization/validation, then approved Phase 2 and authorized Phase 3 UI, validation, screenshots and local preview. The later refinement request explicitly added R-01–R-06 before finalizing Phase 3; these are complete as of 26 December 2026. Phase 4, remote creation, pushes and deployment remain unauthorized.

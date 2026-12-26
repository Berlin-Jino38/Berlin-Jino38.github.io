# 18 — Phase 6 release preparation

Date: **26 December 2026**. The owner approved Phase 5 and authorized Phase 6 only. The candidate stays on `development`. No application, content, design, dependency or framework configuration change was required. This phase adds the release workflow and updates release documentation. Phase 7, merging main, remote creation, pushing and deployment remain unauthorized.

## Reviewable candidate and retained evidence

Intended repository: **`Berlin-Jino38/Berlin-Jino38.github.io`**. Approved production origin: **`https://berlin-jino38.github.io/`**, centralized in `src/lib/site.js`. It is a root user site with no repository base path or custom domain.

The identity-corrected implementation/workflow release candidate is **`c0b873e6e73e2e2684a4ad0b2b449445e0c2e1bf`**, the direct replacement for the former candidate `75140fed983f680ae9a6264b10447dfdafa24905`. Its complete file tree is identical. The pre-preparation development baseline is now `cd0704f0774b651839dbe0a3694c23a5009d2f2a` (identity-only replacement of `e88e97bcb55a4afe8527d090a31ee7f7fc513934`). Main is now `04d0846903ef23e28ee3824ecd700336301cff6d` (replacement of `5675d8d5e58f2c9a2ffbf688c1d7cdce76ebad6a`), with the same initialization file tree and branch position; no production merge occurred.

A documentation-only follow-up records the cleanup after that candidate. The completion handoff identifies its final development HEAD; retrieve the full current promotion/dispatch SHA with `git rev-parse development` and obtain explicit approval for that SHA. This distinction avoids presenting the documentation follow-up as an application change or embedding a commit's own hash into its content. Phase 7 is not authorized.

The existing production export is unchanged: **68 files**, sorted path/file-SHA-256 inventory digest **`0ea3ef75c476dc43bc15d6593b10304374111541b87f7fb723252be124948c3c`**. The local Pages-format tar digest is `e3c98ffe5f9d300925042ce1184352629541810ffc0b1c39686a862c4991395c`. Tar metadata and future Next build IDs can change on CI; capture that run's artifact identity rather than asserting the future archive will have the same hash. Within a run, deployment consumes the exact export tested by its validation job.

[Phase 5](17-phase-5-testing.md) is approved and reused: **99 tests passed**, 33 each in Chromium/Firefox/WebKit, covering all seven widths and four additional breakpoints; axe found zero violations in ten states; full/production dependency audits found zero vulnerabilities. Lighthouse confirmation medians met the requested targets, with the earlier misses/host variance retained. No browser, accessibility, audit or Lighthouse suite was rerun merely because workflow/docs changed. The [Phase 4 report](16-phase-4-optimization.md) remains the historical performance baseline.

The static preview remains **http://127.0.0.1:4173/**, with verified process identity instructions in `.cache/phase5/preview-process.json`. No unrelated development process was stopped.

## Workflow configuration and authorization

Prepared file: [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml). It runs validation on pushes to `development`/`main`, pull requests targeting those branches and manual dispatch. It does not use `pull_request_target` or repository secrets.

| Job        | Permissions                       | Behavior                                                                                                                                                                                                                                                                                                                                       |
| ---------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default    | `{}`                              | No inherited token permissions                                                                                                                                                                                                                                                                                                                 |
| `validate` | `contents: read`                  | Checkout without persisted credentials; pinned Node/npm check; `npm ci`; lint; format check; full locked dependency audit; static build; critical-file/private-path/symlink/résumé-hash checks; matching browser/dependency installation; existing full three-engine suite with zero retries; upload tested `out/`; retain browser diagnostics |
| `deploy`   | `pages: write`, `id-token: write` | Runs only after successful validation and explicit main-commit authorization; reads existing Pages metadata, verifies the approved root destination and deploys the same run's artifact without checkout or rebuilding                                                                                                                         |

Node comes from **`.nvmrc` → 24.24.0**. The runtime step also requires npm to equal `package.json`'s **11.21.3** pin. Existing strict engine/peer settings, exact dependencies and `package-lock.json` remain intact. Both jobs use `ubuntu-24.04`; validation is limited to 30 minutes and deployment to 10 minutes. Browser binaries and OS dependencies use the pinned Playwright wrapper: `npm run test:e2e:install -- --with-deps`; tests use `npm run test:e2e -- --retries=0`. A fresh hosted CI result is not claimed.

Deployment requires all of the following:

- Event is **manual `workflow_dispatch`**, with boolean `deploy` explicitly true (default false).
- Repository is the intended owner/repository and ref is **`refs/heads/main`**.
- `approved_commit` equals the event's full commit SHA. Wrong repository/ref/SHA requests also fail an early shell guard.
- Validation succeeds; failed, cancelled or skipped validation cannot release the artifact.
- The `github-pages` environment's remotely configured protection rules pass. Production jobs share one concurrency group and do not cancel an active deployment.

The checkbox/SHA are technical controls, not standing permission from the owner. Do not submit them until the owner explicitly approves the exact source commit and publication actions. Environment reviewers/branch rules are repository settings, not enforced by declaring an environment name in YAML; configure and verify them after authorized repository creation. Manual dispatch requires the workflow on the repository's default branch. See [GitHub's manual workflow guidance](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) and [environment protections](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

`configure-pages` runs only in the guarded deployment job, with `enablement: false` and no static-generator auto-configuration. It will not create/enable Pages or rewrite Next configuration. Its reported URL must normalize to the approved origin and its base path must be empty. Repository Pages settings must already select **GitHub Actions**. No PAT or custom deployment credential is required; Pages/OIDC execution remains untested until authorized hosting exists.

### Reviewed immutable action pins

Official release/tag metadata and `action.yml` were checked on 26 December 2026. All direct workflow actions are pinned to full commit SHAs with version comments; their JavaScript runtimes use Node 24 independently of the application's pinned Node selection.

| Action                | Reviewed release                                                               | Commit                                     |
| --------------------- | ------------------------------------------------------------------------------ | ------------------------------------------ |
| checkout              | [v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1)              | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| setup-node            | [v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0)            | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| upload-artifact       | [v7.0.2](https://github.com/actions/upload-artifact/releases/tag/v7.0.2)       | `cf430e030ddbb5b0abf93d22962f4752f3646cd9` |
| configure-pages       | [v6.0.0](https://github.com/actions/configure-pages/releases/tag/v6.0.0)       | `45bfe0192ca1faeb007ade9deae92b16b8254a0d` |
| upload-pages-artifact | [v5.0.1](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.1) | `184611a949513b20f61dfa428290541c8711cfdf` |
| deploy-pages          | [v5.0.1](https://github.com/actions/deploy-pages/releases/tag/v5.0.1)          | `368f82528645a54fb793d4d04e342629a3f51346` |

The official Pages upload composite also pins its internal upload-artifact to `043fb46d1a93c77aae656e7c1c64a875d1fc6a0a` (v7.0.1); it is not silently described as the direct v7.0.2 action. Metadata/source copies and versions remain under ignored `.cache/phase6/action-sources/` and `action-pins.json`. Review pins again before publication if releases/advisories change; do not float version tags or update application dependencies implicitly.

## Actual local validation

| Executed check                                                                                                  | Result                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Checksum-verified standalone actionlint **1.7.12**, then `actionlint.exe -oneline .github/workflows/deploy.yml` | Passed, no findings. Audit tool stays in `.cache/phase6/actionlint/`; no project dependency added. [Tool release](https://github.com/rhysd/actionlint/releases/tag/v1.7.12).                                                                                                                                                                                                                                            |
| `node .cache/phase6/validate-workflow.mjs`                                                                      | Passed: six direct action pins/declared inputs, permission/job/event checks, **11 Bash blocks** parsed with Git Bash `bash -n`, runtime/file guards actually executed, and **14 authorization/status scenarios** checked.                                                                                                                                                                                               |
| Local predicate scenarios                                                                                       | Only approved manual main/same-repository/same-SHA/success can deploy. Push/PR/manual-false, missing/wrong SHA, wrong branch/tag/repository, failed/cancelled/skipped validation and literal shell metacharacter input cannot deploy. Shell inputs are passed via environment variables, never interpolated as code.                                                                                                    |
| Pages archive                                                                                                   | GNU tar packaging/extraction with the reviewed action's Linux options produced **68 files**, all byte-identical to the Phase 5 export. `.nojekyll`, root `index.html`/`404.html`, `_next`, images/fonts/icons/licenses, PDF, robots and sitemap are present at the archive root. No symlink/private configuration path is admitted. `include-hidden-files: true` preserves `.nojekyll`; the upload path is only `out/`. |
| Production-origin configuration                                                                                 | Canonical and unique OG/Twitter image tags, source/export JSON-LD equality, absolute approved-origin URLs, robots sitemap reference and single-root sitemap passed. No local/placeholder head origin.                                                                                                                                                                                                                   |
| 404                                                                                                             | Root `404.html` includes noindex; a missing local route returns **404 with the exact exported 404 HTML**. No SPA fallback. GitHub's actual response/headers remain a live check.                                                                                                                                                                                                                                        |
| Public links, `node .cache/phase6/external.mjs`                                                                 | Five displayed project sites and GitHub returned 200 with matching identities; LinkedIn returned 999. Details below.                                                                                                                                                                                                                                                                                                    |

These checks validate local syntax, the explicit predicate/shell guards and packaging. They are not execution of the GitHub expression engine, cache service, artifact upload, environment approvals, OIDC or Pages API. **No GitHub Actions run or deployment was executed.** ShellCheck is unavailable; Bash syntax and harmless guard execution were checked instead. No unsupported browser dependency check was bypassed. Detailed results are local in `.cache/phase6/`; `workflow-validation.json` distinguishes this scope. GitHub's [custom workflow requirements](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) inform the archive/permissions/job dependency design.

Final lint/format/documentation and public candidate/history checks are recorded at completion below. The application/export have not been changed, so the approved Phase 5 suite remains applicable.

## Public candidate, assets and remaining checks

- The explicitly approved unchanged résumé is included at `public/documents/Berlin-Jino-Resume.pdf`, **50,684 bytes**, SHA-256 **`5b4a30c883802a206532578985f8c258bcb447ad537bea08dfc360a3efc73f4c`**. The workflow enforces that approved hash. Its existing personal information/outdated content is the owner's narrow exception; no PDF claims were imported. Future replacement requires review and a corresponding hash-gate update.
- `.gitignore` retains exclusions for dependencies, build outputs, screenshots/reports/caches, local configuration, secrets and private files. Its sole PDF inclusion exception remains the approved résumé; the lock file stays tracked. README/runtime commands and release gates are reviewed/updated. No new code license is assigned; the package remains private/UNLICENSED.
- The original lossless portrait master remains a reproduction input for responsive assets and the existing smoke test. Responsive derivatives, approved social artwork and icon family remain intentional assets. Original public font files are the licensed build inputs; Next's hashed copies serve the browser. These are not new duplicate downloads. Zero-byte directory markers are harmless existing artifacts; no speculative asset removal or relocation invalidates approved evidence.
- Inter, Space Grotesk and JetBrains Mono retain SIL OFL texts; local Simple Icons retain CC0 notice/license and trademark attribution. Original identity/social artwork and the supplied portrait remain approved. No remote reference portrait, generic imagery or new private file was included.

Fresh GET results: `4labsinc.com` → `www.4labsinc.com` **200**; `orangecareplus.com` **200**; `avinanaturale.com` **200**; `focp.ae/zakat/` → `www.focp.ae/zakat/` **200**; `davidweldingworks.in` **200**; GitHub profile **200**. Site identity/title checks match the approved destinations. NearShop was not queried because it never has a displayed action; Manpower has no public URL. No link or project wording changed. `external-links.json` records redirects and timestamp.

**Resolved — Git identity metadata.** After updating the repository-local configuration, the owner explicitly authorized a narrowly scoped cleanup. Local/effective identity was verified as `Berlin Jino <berlinjino55@gmail.com>`; no global configuration was changed. Inspection covered both local branches and all five existing commits: five author and five committer records matched the same workplace identity, with no other contributor identity to replace. No tag, replacement ref or remote ref needed alteration.

A timestamped backup was created outside the repository before rewriting: a complete Git-state copy, a self-contained all-refs bundle, original commit bytes/refs/file hashes and recovery instructions. Its ACL permits only the current Windows account and SYSTEM. Recovery into a separate private bare verification directory reproduced both original branch refs and passed `git fsck`; the bundle checksum was verified before the rewrite. The private location/checksum and original metadata remain outside the public candidate; the owner handoff and ignored `.cache/identity-cleanup/backup-location.json` identify the location. No backup/original refs were added to the publication ref set.

Only the matched author/committer names/emails and the necessarily changed parent object IDs were replaced. For every original commit, verification proved identical tree IDs, message bytes, author/committer timestamp/timezone strings and mapped parent relationships. The five originals map to five replacements; main stays the same root ancestor of development, without a merge. Immediately after the rewrite, all **119 tracked files** were byte-identical and the working tree was clean. Reachable commit metadata and tracked text content across all publication-history commits had **zero workplace-email matches**. Repository-local configuration and both fingerprinted global configuration files were unchanged. `git fsck --full --no-dangling` passed.

This documentation-only follow-up updates the resolved status; application files remain unchanged and application testing is not repeated. Detailed integrity/identity verification remains ignored under `.cache/identity-cleanup/`, with a result copy in the private backup. Phase 5 evidence remains applicable. The identity blocker is resolved; the following manual/live checks remain outstanding.

| Outstanding check    | Required handling                                                                                                                                                                                                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LinkedIn identity    | HTTP 999 restriction persists. Verify the approved profile in an ordinary authorized browser; no fabricated replacement or restriction bypass.                                                                                                                                                                               |
| Assistive technology | Run NVDA/Firefox or another available screen-reader/browser pairing: landmarks/headings, reading order, link names, skip/mobile navigation, focus and downloads. PDF tag/selection checks do not establish reading-order/PDF-UA conformance. Phase 5 keyboard/axe evidence remains valid; full certification is not claimed. |
| Native browser zoom  | Check actual browser UI at 200%/400%: reflow, complete content, focus, header/menu, long contact links and absence of horizontal clipping. Phase 5 viewport/DPR emulation is recorded, not mislabeled as native zoom UI execution.                                                                                           |
| Hosted CI/settings   | First authorized hosted run must verify runner availability, all action APIs, the full suite, dependency audit, artifact retention and `github-pages` protections. Controlled CI performance measurement is advisable given recorded local variance.                                                                         |
| Production           | OG/social previews, actual canonical/image/robots/sitemap/JSON-LD responses, HTTPS/MIME/404 behavior and live browser checks remain pending deployment. No production-origin validation request was made in Phase 6.                                                                                                         |

## Exact future release sequence — requires explicit deployment approval

These are prepared instructions, **not actions executed in Phase 6**. Owner approval must identify the full candidate SHA and authorize production merge, public repository creation/source-history push, Pages configuration and manual deployment. Approval of these documents alone is not publication permission.

1. Complete or explicitly review the outstanding manual checks above. Confirm the current candidate SHA, clean worktree, reviewed public history/assets and the intended account/repository. Recheck for an existing repository/site and stop for integration review if either differs from the proposed new destination; do not overwrite it.
2. After authorization, promote the exact approved development commit using a fast-forward only. In PowerShell:

   ```powershell
   $approvedCommit = Read-Host 'Paste the full commit SHA explicitly approved by the owner'
   if ($approvedCommit -notmatch '^[0-9a-f]{40}$') { throw 'Expected full approved SHA.' }
   if (git status --porcelain) { throw 'Review working-tree changes first.' }
   if ((git rev-parse development).Trim() -ne $approvedCommit) { throw 'Candidate changed since approval.' }
   git merge-base --is-ancestor main $approvedCommit
   if ($LASTEXITCODE -ne 0) { throw 'Main diverged; stop for review.' }
   git switch main
   git merge --ff-only $approvedCommit
   if ($LASTEXITCODE -ne 0) { throw 'Promotion failed; do not push.' }
   ```

3. Create the explicitly approved **public empty repository** `Berlin-Jino38.github.io` under `Berlin-Jino38` using GitHub's UI; do not initialize a competing README/license/history. Preserve the reviewed source license state. Select GitHub Actions as Pages' publishing source, with branch-based/Jekyll publication disabled. If the empty repository cannot expose that setting yet, keep Pages disabled until the source is pushed, then select Actions before dispatch; never enable branch publication as a workaround.
4. Confirm no existing remote would be overwritten, then perform only the approved pushes:

   ```powershell
   git remote -v
   git remote add origin https://github.com/Berlin-Jino38/Berlin-Jino38.github.io.git
   git push --set-upstream origin main
   git push --set-upstream origin development
   git switch development
   ```

   If `origin` already exists, inspect it and stop if it differs; do not replace it blindly. No force push, `push --all`, deletion or history rewrite is part of this procedure. Confirm default branch `main` and wait for validation-only CI; pushes cannot run the deployment job.

5. Configure/verify `github-pages` environment protection: only `main`, an authorized required reviewer where supported, and no unauthorized bypass. Review self-review settings against the available authorized reviewers. Verify actual controls on the account; YAML alone is not proof they are active. Use GitHub's token/OIDC flow, not a new PAT. Record settings and validation run identity before proceeding.
6. In **Actions → Validate and deploy portfolio → Run workflow**, choose **main**, explicitly enable **deploy**, and paste the **same full approved SHA** into `approved_commit`. Confirm `main` still identifies that commit. Approve the environment job only under the owner's deployment authorization. This run rebuilds/validates once, uploads the tested export and deploys that artifact without rebuilding it in the deploy job.
7. Record source SHA, workflow run/attempt, artifact ID/digest, deployment ID and actual page URL. Execute the post-deployment checks below, retain the reviewed evidence outside Git, and report the outcome. Future releases still require explicit authorization; this is not a standing automatic-publication policy.

## Post-deployment verification and rollback

After authorized deployment, verify `https://berlin-jino38.github.io/` over HTTPS and a missing path returning 404. Check `_next` scripts/styles, local images/fonts/icons and the résumé (PDF MIME, filename, approved hash and every download action). Recheck navigation, clean enhanced URLs, native anchors, scroll spy, keyboard/reduced motion and content at all seven widths. Confirm console/network behavior and approved external destinations. Use the actual deployed artifact/production context rather than passing a live URL to the existing hard-coded localhost tests and claiming they tested production.

Verify canonical/OG URL, absolute PNG sharing URL/MIME/1200×630 dimensions, Twitter image/card, favicon/Apple icon, root-only sitemap, robots reference and accurate JSON-LD. Test actual social-crawler previews after the image is public; document cache delay rather than changing correct metadata speculatively. Recheck live performance/accessibility as appropriate. Do not submit indexing, add tracking or configure a custom domain implicitly.

Before every deployment retain the preceding known-good source/run/deployment/artifact identity and manual approval. Failed validation should leave the previous site unchanged. For a bad deployed release, obtain explicit rollback approval, restore known-good source through a reviewed revert on development, validate it, fast-forward main to the newly approved revert commit and manually dispatch with that new SHA. Preserve history; do not force-push. If an older artifact is retained, its direct redeployment still requires explicit approval and proof of identity; this workflow intentionally does not select arbitrary prior-run artifacts. Diagnostic/Pages artifacts are retained for seven days, so keep approved rollback evidence separately as needed.

If this is the first deployment, there is no earlier known-good portfolio deployment to assume. For an urgent privacy/security exposure, coordinate disabling public Pages access and remediation with the owner; no unapproved destructive or credential action is implied. Live verification and rollback have not been executed in this phase.

## Completion gate

**Phase 6 and the later authorized Git identity cleanup are complete for owner review; public release remains gated.** The recorded Phase 6 actionlint, action pin/input, Bash/authorization, archive/404/SEO/résumé, lint/format and privacy checks remain valid. The historical Phase 6 pattern scan covered 119 prospective public files and the pre-candidate history; its zero pattern findings did not waive the identity concern. The separately authorized cleanup above now resolves that concern with direct metadata/content and integrity verification. No application or workflow file was changed by this follow-up.

The historical identity-gate exit 1 is retained in the Phase 6 evidence rather than relabeled as a pass. The new cleanup verification supersedes that finding: both branches' publication history now uses the configured identity, with original trees/messages/timestamps/parent relationships preserved and no workplace-email matches. The external backup remains private. Only five release/instruction Markdown files change in the documentation follow-up; no application, dependency, lock, workflow or asset file changes. Scoped document and Git checks are executed; application builds/browser/Lighthouse/audit runs are not repeated.

The current export is unchanged from approved Phase 5. Hosted workflow execution, repository settings/OIDC, manual LinkedIn/assistive-technology/native-zoom checks and production responses remain unexecuted as stated above. No main merge, remote creation, public push, deployment or Phase 7 action is authorized or performed. **The Git identity gate is resolved. Stop here and await explicit Phase 7 approval.**

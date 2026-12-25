# 09 — Deployment guide

Status: future release procedure only. Local Git initialization is authorized for Phase 2. No remote repository, workflow or deployment has been created. Explicit approval is required before remote creation, pushing code or public deployment; Phase 3 UI is complete; Phase 4 and release authorization are pending.

## Destination and static artifact

GitHub owner: `Berlin-Jino38`. Proposed public repository: `Berlin-Jino38.github.io`. Expected production origin: `https://berlin-jino38.github.io/`. The expected URL is a configuration proposal, not evidence of an existing deployment.

A user-site repository follows GitHub's `<owner>.github.io` convention and serves at the root path. GitHub Pages supports static files and public repositories on GitHub Free; see [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). No purchased domain or paid hosting is required.

Next.js configuration will use `output: 'export'`; `next build` produces `out/`. Use root-relative local assets, an empty base path for this user site, consistent canonical URLs and a `.nojekyll` file so `_next` assets are preserved. Do not use `next export`, `next start`, a Node hosting service or GitHub Pages Jekyll processing for this artifact.

## Local release preparation after development approval

1. Complete the application and content against the approved requirements and reference decisions.
2. Obtain an explicitly selected, privacy-reviewed public résumé; verify every résumé control opens/downloads it. Missing résumé blocks release.
3. Repeat project/profile URL checks. Investigate NearShop's 502 and Orange Insurance's DNS failure; manually verify LinkedIn. Under approved D-06, if either project is still unavailable, hide its Visit Website button while retaining project information and the original URL record. Do not invent replacement URLs or describe unavailable destinations as verified.
4. Run locked install, explicit lint/format checks, production build, Playwright, accessibility review and Lighthouse on the static export. Record results and limits in [08](08-testing-strategy.md).
5. Inspect `out/` for expected metadata/assets and check that runtime image optimization, APIs, unapproved analytics and remote fonts/scripts are absent.
6. Review prospective public source/assets/docs and Git history for secrets, phone numbers, private PDFs, confidential project details and unnecessary personal metadata. Confirm asset licenses and no unapproved code license has been assigned.
7. Prepare a concrete release summary with commit/artifact identity, screenshots, measurements, remaining issues and exact publication actions for approval.

Local Git and main/development branches were created under Phase 2 authorization, with development active. Main anchors the local initialization baseline; it is not a published release. Preparing or committing a candidate locally does not authorize a remote push.

## Proposed GitHub Actions design

Add `.github/workflows/deploy.yml` only during an authorized implementation phase. Use current reviewed action versions, preferably pinned to immutable commit SHAs with readable version comments. Recheck action releases when writing the workflow rather than copying stale version tags from this document.

Validation should run on development changes and pull requests. The validation job has `contents: read`, checks out source, configures the pinned Node version, runs `npm ci`, lint, formatting and production build, installs matching Playwright browser dependencies, tests the static export and collects audit evidence. Upload the deployment artifact from **the tested `out/` directory**; do not rebuild a different artifact during deploy. Upload diagnostic reports separately with bounded retention, including failure evidence.

Deploy is a separate job that depends on successful validation. Use the official Pages configure/upload/deploy actions; give the deployment job only necessary `contents: read`, `pages: write` and `id-token: write` permissions and the `github-pages` environment. Restrict deployment to approved production commits; development/PR checks must never publish. Use a deployment concurrency group and prevent overlapping releases. The [official custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) describes artifact dependencies, environment and required permissions.

Initial proposal: validation can run automatically, while publication requires manual workflow dispatch for an approved `main` commit plus environment protection where available. Do not assume required-reviewer controls exist on the user's plan; inspect available settings. User approval remains necessary for the first repository/push/deployment actions even if a workflow can technically run. Obtain standing approval before enabling any later automatic-publication policy.

## Publication sequence — requires explicit authorization

After the user approves the concrete release and specified actions:

1. Confirm repository availability and user ownership; do not overwrite an existing repository or user site.
2. Create the approved public repository and remote if authorized, then push only reviewed branches/commits.
3. Select GitHub Actions as the Pages publishing source and configure production branch/environment protections as available.
4. Trigger the approved workflow for the reviewed commit, monitor validation and deploy results, and retain artifact/deployment identifiers.
5. Confirm the deployment points to the tested artifact and expected root URL.
6. Execute the live checks below and document the production result.

If the requested repository already exists, inspect it read-only first and agree on integration; do not replace its contents under the assumption that the name is unused.

## Live verification

Check HTTPS response, root route and 404; all `_next` CSS/JS, images, fonts, icons and PDF; mobile/desktop navigation and anchor offsets; external destinations; valid résumé viewing/download; canonical/Open Graph/social metadata; robots/sitemap and Person JSON-LD. Check console/network errors and obvious layout regressions. Verify any claimed hosting headers directly; Next.js runtime header configuration cannot establish them on static Pages.

Re-run relevant audits on the live site and record discrepancies from local lab measurements. Updating search-console ownership or submitting to indexing services is a separate authorized action, not implied by creating metadata.

## Rollback and blockers

Retain the previous known-good commit/deployment identity. For a failed release, restore a reviewed known-good artifact/commit through the protected release process and verify it. Do not force-push or delete history as a routine rollback. For a privacy exposure, coordinate removal of public access and content, rotate any affected credentials and plan history cleanup explicitly; deleting the latest file alone is insufficient.

Current release blockers: no approved résumé, outstanding later-phase optimization/comprehensive acceptance/audits and no publication authorization. Phase 3 UI and Chromium checks are complete; see 14. Reference/content/portrait/title decisions are resolved. URL rechecks remain required; approved D-06 defines the unavailable-link fallback, and LinkedIn needs manual verification. A Phase 2 foundation build is not a release candidate.

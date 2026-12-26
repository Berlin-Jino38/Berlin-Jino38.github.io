# 09 — Deployment guide

Status: Phase 5 is approved and Phase 6 release preparation is complete for owner review. The workflow is prepared locally; [18](18-phase-6-release-preparation.md) contains actual checks, action pins, candidate identity and exact future steps. No main merge, remote creation, push or deployment occurred. Phase 7/publication require explicit owner approval.

The later owner-authorized workplace-identity cleanup is complete after a verified private backup outside the repository. Main/development commit IDs changed only as required by the metadata rewrite; existing file trees, messages, timestamps and branch relationships were preserved. The identity publication gate is resolved, with the replacement candidate recorded in [18](18-phase-6-release-preparation.md). Application testing is reused because application files are unchanged. This does not authorize any release action.

## Destination and static artifact

GitHub owner: `Berlin-Jino38`. Proposed public repository: `Berlin-Jino38.github.io`. Expected production origin: `https://berlin-jino38.github.io/`. The expected URL is a configuration proposal, not evidence of an existing deployment.

A user-site repository follows GitHub's `<owner>.github.io` convention and serves at the root path. GitHub Pages supports static files and public repositories on GitHub Free; see [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). No purchased domain or paid hosting is required.

Next.js configuration will use `output: 'export'`; `next build` produces `out/`. Use root-relative local assets, an empty base path for this user site, consistent canonical URLs and a `.nojekyll` file so `_next` assets are preserved. Do not use `next export`, `next start`, a Node hosting service or GitHub Pages Jekyll processing for this artifact.

## Local release preparation after development approval

1. Complete the application and content against the approved requirements and reference decisions.
2. Obtain an explicitly selected, privacy-reviewed public résumé; verify every résumé control opens/downloads it. Missing résumé blocks release.
3. Repeat displayed project/profile URL checks and manually verify LinkedIn. Orange Insurance now uses the owner-approved https://orangecareplus.com/ (200 and intended Orange insurance/wellness identity verified during refinements); hide its action if unavailable at release. NearShop must retain its record/contributions with no external action regardless of availability. Do not restore that action based on a later availability check or invent replacement URLs.
4. Run locked install, explicit lint/format checks, production build, Playwright, accessibility review and Lighthouse on the static export. Record results and limits in [08](08-testing-strategy.md).
5. Inspect `out/` for expected metadata/assets and check that runtime image optimization, APIs, unapproved analytics and remote fonts/scripts are absent.
6. Review prospective public source/assets/docs and Git history for secrets, phone numbers, private PDFs, confidential project details and unnecessary personal metadata. Confirm asset licenses and no unapproved code license has been assigned.
7. Prepare a concrete release summary with commit/artifact identity, screenshots, measurements, remaining issues and exact publication actions for approval.

Local Git and main/development branches were created under Phase 2 authorization, with development active. Main anchors the local initialization baseline; it is not a published release. Preparing or committing a candidate locally does not authorize a remote push.

## Pending production SEO configuration

The owner approved the intended production origin `https://berlin-jino38.github.io/` during Phase 4. Configuration is centralized in `src/lib/site.js`. This supersedes the earlier origin deferral and does not authorize publication. See [Phase 4 evidence](16-phase-4-optimization.md) for executed local validation.

- [x] Confirm intended public HTTPS root origin with the owner; no repository base path is configured.
- [x] Configure `src/lib/site.js` and verify canonical and Open Graph URL in the export.
- [x] Configure absolute Open Graph/Twitter URLs for the existing 1200 × 630 PNG; verify local response, MIME, dimensions and metadata. Remove the old conditional relative head tags.
- [x] Verify production Person/ProfilePage/WebSite URLs, image and stable @id references.
- [x] Export explicitly static `src/app/sitemap.js` using `createSitemapEntries`, with only the root canonical page and no section fragments.
- [x] Export the approved production sitemap reference in robots.txt.
- [x] Inspect exported HTML/JSON-LD/robots/sitemap for local or placeholder origins and validate static HTTP responses.
- [ ] After separately authorized deployment, verify the live absolute image URL, actual hosting MIME, structured data and external sharing previews. No indexing submission is authorized by metadata work.

The original URL-independent foundation and generated identity assets are recorded historically in [15](15-phase-3-refinements.md); [16](16-phase-4-optimization.md) records the completed local production-origin configuration. Live production validation remains pending.

## Prepared GitHub Actions workflow

The authorized Phase 6 adds [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml), with immutable official action commits and readable version comments verified on 26 December 2026. Exact versions, the official composite's internal pin and local validation limitations are in [18](18-phase-6-release-preparation.md). No hosted workflow was run.

Validation should run on development changes and pull requests. The validation job has `contents: read`, checks out source, configures the pinned Node version, runs `npm ci`, lint, formatting and production build, installs matching Playwright browser dependencies, tests the static export and collects audit evidence. Upload the deployment artifact from **the tested `out/` directory**; do not rebuild a different artifact during deploy. Upload diagnostic reports separately with bounded retention, including failure evidence.

Deploy is a separate job depending on successful validation. Its only token permissions are `pages: write` and `id-token: write`; it does not check out source or rebuild. It uses the official configure/deploy actions, the `github-pages` environment and production concurrency without cancelling an active deployment. Pages metadata must match the approved root origin; auto-enablement and generator auto-configuration are disabled. The [official custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) describes artifact dependencies, environment and required permissions.

Validation can run automatically. Publication requires manual dispatch on `main`, the `deploy` checkbox explicitly true, an exact matching approved SHA and the intended repository, plus environment protection. The default is validation only; invalid deployment requests fail early. Configure and verify actual reviewer/branch protections after approved repository creation; YAML alone does not establish them. Owner approval is required for each publication. No standing automatic-publication policy is introduced.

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

Current release gates: owner review of [18](18-phase-6-release-preparation.md), outstanding manual checks, actual remote/Pages protection configuration and explicit authorization for the reviewed candidate's production merge/public push/deployment. LinkedIn, native zoom and assistive-technology checks remain limited or pending. The owner intends to replace the temporarily approved older résumé. The refinement amendment overrides D-06 for NearShop and Orange. Production-origin SEO is configured and locally validated; live hosting/sharing verification remains pending. No published release is claimed.

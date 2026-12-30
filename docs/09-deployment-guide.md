# 09 — Deployment guide

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original résumé is withheld pending an approved replacement. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Status: Initial production deployment and all ten manual production checks are reported complete. Post-launch refinements are prepared on development; this updated version has not been deployed. See [19](19-phase-7-production-deployment.md) for historical results, current validation and remaining verification.

## Destination and static artifact

Repository: **`Berlin-Jino38/Berlin-Jino38.github.io`**. Production URL: **https://berlin-jino38.github.io/**. This is a root user site with no custom domain or repository base path. The owner reports the initial production deployment succeeded.

A user-site repository follows GitHub's `<owner>.github.io` convention and serves at the root path. GitHub Pages supports static files and public repositories on GitHub Free; see [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). No purchased domain or paid hosting is required.

Next.js configuration uses `output: 'export'`; `next build` produces `out/`. Use root-relative local assets, an empty base path for this user site, consistent canonical URLs and a `.nojekyll` file so `_next` assets are preserved. Do not use `next export`, `next start`, a Node hosting service or GitHub Pages Jekyll processing for this artifact.

## Local release preparation

1. Complete the application and content against the approved requirements and reference decisions.
2. Keep the original restricted PDF private. Include only the reviewed replacement and verify its approved SHA-256, successful PDF response and all three downloads with/without JavaScript. Any future replacement needs separate review and matching data/test/workflow changes.
3. Confirm every professional project has a generic business-domain name/identifier and no URL or website action. Repeat checks for the independent public project and profile links; manually verify LinkedIn.
4. Run locked install, explicit lint/format checks, production build, Playwright, accessibility review and Lighthouse on the static export. Record results and limits in [08](08-testing-strategy.md).
5. Inspect `out/` for expected metadata/assets and check that runtime image optimization, APIs, unapproved analytics and remote fonts/scripts are absent.
6. Review prospective public source/assets/docs and Git history for secrets, unapproved personal numbers, private PDFs, confidential project details and unnecessary personal metadata. Confirm asset licenses and no unapproved code license has been assigned.
7. Prepare a concrete release summary with commit/artifact identity, screenshots, measurements, remaining issues and exact publication actions for approval.

Develop on `development`; release through `main` after review. Local preparation does not itself publish changes.

## Production SEO configuration

Production URLs are centralized in `src/lib/site.js`. See [Phase 4 evidence](16-phase-4-optimization.md) for historical local validation and [19](19-phase-7-production-deployment.md) for launch status.

- [x] Confirm intended public HTTPS root origin with the owner; no repository base path is configured.
- [x] Configure `src/lib/site.js` and verify canonical and Open Graph URL in the export.
- [x] Configure absolute Open Graph/Twitter URLs for the existing 1200 × 630 PNG; verify local response, MIME, dimensions and metadata. Remove the old conditional relative head tags.
- [x] Verify production Person/ProfilePage/WebSite URLs, image and stable @id references.
- [x] Export explicitly static `src/app/sitemap.js` using `createSitemapEntries`, with only the root canonical page and no section fragments.
- [x] Export the approved production sitemap reference in robots.txt.
- [x] Inspect exported HTML/JSON-LD/robots/sitemap for local or placeholder origins and validate static HTTP responses.
- Recheck live absolute image URL, hosting MIME, structured data and sharing previews after every release. The initial ten manual production checks are reported complete; the changed version awaits live verification.

The original URL-independent foundation and generated identity assets are recorded historically in [15](15-phase-3-refinements.md); [16](16-phase-4-optimization.md) records the completed local production-origin configuration. The initial deployment is reported verified; repeat live checks for subsequent releases.

## GitHub Actions workflow

The workflow in [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) retains immutable action pins and all Phase 6 validation/security checks. [18](18-phase-6-release-preparation.md) preserves the initial workflow evidence; [19](19-phase-7-production-deployment.md) records the updated trigger behavior and current checks.

Validation should run on development changes and pull requests. The validation job has `contents: read`, checks out source, configures the pinned Node version, runs `npm ci`, lint, formatting and production build, installs matching Playwright browser dependencies, tests the static export and collects audit evidence. Upload the deployment artifact from **the tested `out/` directory**; do not rebuild a different artifact during deploy. Upload diagnostic reports separately with bounded retention, including failure evidence.

Deploy is a separate job depending on successful validation. Its only token permissions are `pages: write` and `id-token: write`; it does not check out source or rebuild. It uses the official configure/deploy actions, the `github-pages` environment and production concurrency without cancelling an active deployment. Pages metadata must match the approved root origin; auto-enablement and generator auto-configuration are disabled. The [official custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) describes artifact dependencies, environment and required permissions.

Pushes to `development` validate only. Pushes to `main` validate and deploy automatically on success, only in the production repository. Pull requests and input-free manual runs validate only. There is no manual SHA input or deployment checkbox. The validation job uploads the tested artifact only after every required check passes; `deploy` requires that successful job and never rebuilds. Failed, cancelled or skipped validation cannot deploy.

Workflow concurrency separates event/ref groups. Main runs are serialized without cancellation; newer development checks may cancel superseded runs. Production deployments also share a non-cancelling group. GitHub may replace an older pending run with a newer one; this does not promise a deployment for every intermediate commit. Avoid rerunning obsolete main releases; use a new reviewed revert for rollback. See [GitHub concurrency guidance](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency).

## Future release sequence

1. Prepare and review changes on development; run lint, formatting, audit, production build and all three browser engines. Check the designated contact number, approved resume actions and PDF bytes, static assets and modified-file privacy.
2. After release approval, commit and push development; wait for successful hosted validation.
3. Promote the reviewed change to main using the repository release process and push main. This push triggers production deployment after the same checks pass.
4. In repository Settings → Pages, retain **GitHub Actions** as the publishing source. Restrict the `github-pages` environment to main. Review actual repository/environment rules before enabling the updated policy; any required reviewer still adds a manual gate and must be reconciled with the intended automatic release behavior. YAML does not prove settings are active.
5. Monitor the main run, retain source/run/artifact/deployment identifiers, and confirm deployment uses that run’s tested artifact. The deployment job verifies the production root destination and cannot enable Pages automatically.
6. Run the live checks below. Record the deployed revision and results before marking the changed version released.

## Live verification

Check HTTPS response, root route and 404; all `_next` CSS/JS, images, fonts and icons; mobile/desktop navigation and anchor offsets; permitted external destinations; enabled resume actions and HTTP 200/PDF MIME for the unchanged reviewed replacement; canonical/Open Graph/social metadata; robots/sitemap and Person JSON-LD. Confirm professional project identifiers/URLs remain absent. Check console/network errors and obvious layout regressions. Verify any claimed hosting headers directly; Next.js runtime header configuration cannot establish them on static Pages.

Re-run relevant audits on the live site and record discrepancies from local lab measurements. Updating search-console ownership or submitting to indexing services is a separate authorized action, not implied by creating metadata.

## Rollback and blockers

Retain the previous known-good commit/deployment identity. For a failed release, restore a reviewed known-good artifact/commit through the protected release process and verify it. Do not force-push or delete history as a routine rollback. For a privacy exposure, coordinate removal of public access and content, rotate any affected credentials and plan history cleanup explicitly; deleting the latest file alone is insufficient.

Current refinements await review, publication and hosted/live verification. The updated workflow has not run on GitHub yet. Keep the original restricted PDF privately unchanged and include only the reviewed replacement in the public build. Full assistive-technology and PDF conformance testing are not established by automated results.

# 10 — Maintenance guide

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original résumé is withheld pending an approved replacement. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Status: proposed operations for the future deployed site. No live deployment exists from this work.

## Content changes

Keep profile/contact/education in `src/data/profile.js`, experience in `experience.js`, project contributions and links in `projects.js`, skill categories in `skills.js` and navigation in `navigation.js`. These files were populated during Phase 3. Update [04](04-content-specification.md) with approved wording and [11](11-implementation-plan.md) with material decisions.

Review employer/title, “Present”, experience duration, project availability and copyright when circumstances change. Do not silently increase the experience claim or assume continued employment from a browser date. Display Full Stack Developer without an additional designation label; preserve team work versus individual ownership.

New projects need approved contribution scope, public URL if available and confidentiality review. Do not invent screenshots, metrics, repository links, tools or business outcomes. Skill changes need factual approval; do not add implementation tools as professional claims automatically.

## Asset replacement

For a new portrait, preserve its approved appearance and aspect ratio, inspect metadata, produce static-compatible local variants, update dimensions and visually verify all layouts. For a résumé, obtain explicit selection/publication approval, review text/metadata/attachments, replace `public/documents/Berlin-Jino-Resume.pdf`, verify links/content and test opening plus downloading. Keep private originals and old unapproved résumés outside the repository. Public Git history can retain replaced versions; review sensitive changes accordingly.

Maintain font/icon license notices and local references. Do not add third-party font/script dependencies or tracking as part of a routine asset update.

## Dependency and runtime maintenance

Review advisories and supported Node/Next.js/React versions regularly and before each release. A monthly review is a proposed human process, not a scheduled automation. Upgrade on the development branch in small, reviewable sets. Check migration notes, Node/peer compatibility, static export behavior and browser support; regenerate the lock with npm. Use `npm ci` to confirm reproducibility.

Review dependency findings for actual exposure; do not blindly apply forced upgrades. Resolve material risks or document the decision before release. Framework updates may alter fonts, image handling, generated CSS or metadata, so run export and visual/SEO checks as well as functional tests.

## Verification and releases

Run targeted checks for small changes and the full release suite for framework/layout/navigation changes or a new release candidate. Update actual results in [08](08-testing-strategy.md), including failed/skipped checks and fixes. Keep reports/screenshots as local or CI artifacts outside Git; link their verified locations in the record.

Professional project URLs and website actions are prohibited. Repeat only permitted public link checks before releases. Do not infer replacement destinations. The original résumé remains withheld pending separate replacement approval. LinkedIn bot restrictions require manual validation.

Follow [09](09-deployment-guide.md). Until the user grants a standing publication policy, obtain explicit approval for public pushes/deployments. Prefer protected production releases of the tested artifact and retain the previous known-good commit for rollback.

## Incidents and scope changes

For broken assets or layout regressions, reproduce against the static export and production, identify affected views and either fix with verification or restore the previous known-good release. For exposed confidential information, notify the owner, limit further exposure and plan removal/history cleanup and any credential rotation; do not hide the incident by editing only the visible text.

A contact form, CMS, authentication, database, analytics, AI integration, custom domain or hosting migration is a scope change requiring a new architecture/privacy review and authorization. Historical analytics work in a project description does not authorize portfolio tracking.

Keep the README, deployment assumptions and AGENTS.md current after approved changes. Record what was actually deployed and measured rather than carrying forward stale success claims.

## Post-launch releases

Develop on development and review changes before publication. Development pushes validate; main pushes automatically validate and deploy the exact tested export. Follow [09](09-deployment-guide.md) for release, live verification and history-preserving rollback. Keep only the designated contact number in profile data; review a replacement separately and coordinate availability, regression and workflow changes before enabling downloads. Retain detailed diagnostics outside public documentation and distinguish historical measurements from new checks. Current confidentiality status and validation are in [21](21-confidentiality-remediation.md).

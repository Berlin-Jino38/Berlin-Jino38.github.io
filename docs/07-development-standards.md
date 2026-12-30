# 07 — Development standards

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original résumé is withheld pending an approved replacement. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Status: Current development standards. See [19](19-phase-7-production-deployment.md) for release status.

## Scope and documentation

Preserve the architecture, design decisions and pinned versions. Document changes and actual checks; prepare a reviewable result before publication.

Maintain requirements, content, design decisions, progress and test results with each material change. Record the reason and consequences of architecture changes. Minor engineering choices can be made within approved scope; major design, architecture, privacy or scope changes require user review.

## JavaScript and component conventions

Use JavaScript/JSX with ES modules. Component files and component exports use PascalCase; functions/variables use camelCase; constants use descriptive names. Keep stable content IDs separate from display labels. Store static approved data in `src/data/` and import it directly. Do not introduce TypeScript files or a TypeScript migration.

Prefer small cohesive server components. Use a client boundary only for browser state/events, with cleanup for listeners. Derive shared navigation, contact and project destinations from central data. Avoid a state library, animation framework, UI kit or utility package when native HTML/CSS/JavaScript is sufficient.

Use semantic lists for responsibilities and skills, articles for project cards, native links for navigation and buttons for state changes. Never nest interactive elements. Preserve accessible names, meaningful visible labels and deterministic heading IDs. Do not use raw HTML injection for reference markup; rebuild it as maintainable components. JSON-LD is the narrow structured-data serialization case and must use approved data with safe escaping.

## Styling and assets

Use the documented tokens in compiled Tailwind/global CSS. Preserve exact reference measurements rather than replacing them with similarly named defaults. Keep component variants small and explicit. Avoid dynamically assembled class fragments that Tailwind cannot discover; map to complete static class strings.

Use mobile-first adaptations with approved breakpoint/composition changes. Fix intrinsic sizing, wrapping, grid minimums and spacing at the source of overflow. Keep the portrait's full aspect ratio; use explicit dimensions and avoid layout shifts. Do not load remote prototype scripts/fonts/images at runtime. Store licensed icon/font notices locally. Do not add project images or substitute stock portraits.

## Content and privacy

Use [04](04-content-specification.md) as the approved-content ledger once reviewed. Correct reference placeholders using supplied public data; do not invent facts, business outcomes, technology labels or URLs. Preserve team context. Review changes to résumé, metadata, structured data, asset names and repository documents for private information.

The original restricted resume remains private. The user has supplied a separately reviewed replacement and approved enabling its unchanged download. Other local PDFs are not publication inputs. Do not copy private documents into the repository as temporary working files. Keep local absolute input paths out of public application output.

## Dependencies and tooling

At initialization, check current stable package releases, peer dependencies, Node support, licenses and advisories. Pin selected versions, generate the lock with npm and use `npm ci` for reproducible installs. Align `next` and the official `@next/eslint-plugin-next`, and keep React/React DOM compatible. Use compatible supported React lint plugins; do not bypass peer failures with force or legacy resolution. The full `eslint-config-next` preset was replaced to avoid its legacy-plugin peer conflicts and EOL ESLint 9.

Use ESLint flat configuration with Next.js/React accessibility guidance and Prettier for formatting. Proposed formatting: two spaces, semicolons, single quotes, trailing commas where supported and 100-character print width. These are minor conventions; actual formatted output may wrap prose and markup differently without changing content.

Available script definitions are centralized in [package.json](../package.json) and documented in [README](../README.md). They cover dev/build/static preview, explicit lint/format, Playwright discovery/installation/testing and approved portrait conversion. Reuse the historical Lighthouse baseline when no performance-affecting changes require new measurement; run accessibility checks for UI changes. Preview serves `out/` without SPA fallback. Follow the main-push release policy in [09](09-deployment-guide.md); development validation must not publish or enable tracking.

Windows observation: `npm.ps1` is blocked by execution policy. Use `npm.cmd` and `npx.cmd`; do not weaken system execution policy. No Python dependency is needed for this project.

## Git and review

Local Git initialization is authorized with `main` as production and `development` for initialization/implementation. Make focused commits with clear purposes, such as `chore: initialize static portfolio foundation`. Do not create remotes or push until explicitly approved. Never rewrite existing user history or discard unrelated changes.

Before the first commit, add ignore rules for `node_modules/`, `.next/`, `out/`, test reports/results, Lighthouse artifacts, temporary files, local environment files, editor files and private/unapproved inputs. Keep intentional sample configuration secret-free. Public assets are included only after review. Inspect staged contents and history for sensitive data before a public push; `.gitignore` does not remove already tracked material.

Do not assign an open-source license to the user's code or assets without authorization. Preserve applicable third-party notices.

## Verification and completion

Run checks appropriate to each change and the full release suite before publication. Do not write redundant tests that only mirror markup; test meaningful user flows, export behavior and failure conditions. Do not disable failing checks or mark an unapproved public PDF or unsupported engine as passing. Verify approved PDF bytes and download behavior explicitly. Record command, environment, result and evidence location. A successful build does not substitute for accessibility, responsive, link or download testing.

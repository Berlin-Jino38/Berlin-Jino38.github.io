# 22 — Final confidentiality and production readiness audit

30 December 2026; branch `development`. No commit, staging, push, merge, deployment, ref change or history rewrite performed. Existing recovery records remain untouched.

**Overall confidentiality: FAIL because reachable Git history retains restricted material. Current working files, approved resume and fresh static export: PASS. Publication remains blocked.**

## Current candidate

The audit covers every tracked working file, new non-ignored files, public assets and all 69 freshly exported files. It includes website data, HTML, JavaScript, JSON-LD, metadata, accessibility labels, README, AGENTS.md, documentation, tests, scripts, configuration and PDF extraction. Private historical name/ID/domain seeds and existing variant patterns are checked case-insensitively, including separator and encoded spellings. Inspection outputs and mappings remain in ignored local storage.

No restricted client identifier or URL remains in the candidate. The employer occurs only in employment-related source/specification content and the resume's employment history. All six cards have generic IDs/titles, distinct business domains and contributions matching the approved content specification. Technologies, roles and contribution counts match the prior baseline; workforce content contains no GraphQL. Professional cards have no URL or website action. The independent project's complete data and approved website link are unchanged.

The unchanged reviewed replacement is 69,365 bytes, one page, SHA-256 `6fbfcb96ecaadb8f9796e54d64124eb27e868ee84bf608d544b7039d5bfec6d5`. Extracted text, metadata, annotations, six hyperlinks and outline contain no restricted client information. It has no attachments or JavaScript actions. Public and exported PDF bytes match; each contains only this approved PDF. The original private recovery PDF still matches its recorded hash.

## Newly executed checks

Runtime: Node 24.24.0, npm 11.21.3; Next.js 16.5.3, React 19.3.1, ESLint 10.17.0, Prettier 3.10.3, Playwright 1.66.1. PowerShell commands first prepend `D:\portfolio\.cache\runtime\node-v24.24.0-win-x64` to `PATH`; builds set `NEXT_TELEMETRY_DISABLED=1`. Dependencies, lockfile, framework configuration and helpers are unchanged.

| Command / check                                                                                                                                                        | Result                                                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm.cmd run lint`                                                                                                                                                     | PASS, zero warnings.                                                                                                                                                                             |
| `npm.cmd run format:check`                                                                                                                                             | PASS.                                                                                                                                                                                            |
| `npm.cmd run build`                                                                                                                                                    | PASS, production static export. Initial sandbox attempt failed with worker-launch `EPERM`; the same command succeeded outside the sandbox.                                                       |
| `npm.cmd run test:e2e:chromium -- --workers=1 --retries=0 --grep 'displayed identity and anonymized\|sections, anchors, project ownership\|approved resume downloads'` | PASS, 3/3, zero retries, 25.1 seconds, against the static export through port 4173.                                                                                                              |
| `& '.cache/runtime/node-v24.24.0-win-x64/node.exe' .cache/final-audit-20261230/audit.mjs`                                                                              | PASS for candidate confidentiality, approved copy, PDF hash/content, public image metadata and original recovery PDF integrity; historical exposure remains. Helper and diagnostics are ignored. |
| `git diff --check`                                                                                                                                                     | PASS.                                                                                                                                                                                            |

The download regression verifies HTTP 200, PDF MIME type, exact approved bytes, all three native downloads at 390/1440 px with JavaScript enabled/disabled (12 actual downloads), and an unapproved path returning 404. Content regressions verify six cards, exact titles/domains, ownership, contributions, permitted links and enabled download controls.

Audit setup initially hit sandbox Git-launch `EPERM` and an unsupported PDF-reader cleanup method; both were resolved without product changes. An overly broad punctuation-normalization match crossed unrelated minified JavaScript tokens; inspection confirmed a false positive. Separator-aware matching retains historical name/ID/domain coverage and clears that chunk.

Reuse the completed responsive, accessibility and supported Ubuntu-host Chromium/Firefox/WebKit acceptance evidence in [21](21-confidentiality-remediation.md), including 99/99 tests and zero axe violations in ten states. Lighthouse evidence remains historical in [17](17-phase-5-testing.md); recorded variance/limits remain applicable. No full browser, accessibility, Lighthouse or live-production suite was repeated. Windows-local Firefox/WebKit launch limitations remain.

## History and publication blockers

Read-only inspection covered all 323 locally reachable objects and 11 commits, commit messages, tree paths, blob contents, historical PDF extraction and all refs: two local branches, two remote-tracking branches, no tags. Every reachable commit retains restricted material; the one historical PDF is restricted. A new clean commit alone would preserve this exposure.

The previously recorded live-site/original-PDF exposure and inaccessible artifact contents in [21](21-confidentiality-remediation.md) remain unresolved by this local audit. Remote-only/hidden refs, authenticated logs/artifact contents, caches and third-party copies were not newly verified.

Approval-required strategy: reverify the existing private backup in durable access-controlled storage; prepare an isolated mirror with private context-aware replacements, remove historical restricted PDFs while preserving the approved replacement, and sanitize all affected refs/messages/paths. Verify rewritten refs and candidate exports before presenting an exact rollback and publication plan. Obtain separate explicit approval for history rewrite/force-push and remote artifact/log cleanup; coordinate collaborator fresh clones and review cached exposure. No such action has been performed.

Next Git commands after explicit approval, for a local remediation commit only:

```powershell
git add -u
git add docs/21-confidentiality-remediation.md docs/22-final-confidentiality-audit.md
git diff --cached --check
git diff --cached --stat
git diff --cached
git commit -m "Remediate portfolio confidentiality"
```

Do not push, merge or deploy this history. History cleanup and publication need their own approved concrete plan.

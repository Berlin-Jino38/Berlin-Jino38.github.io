# 23 — Minimatch security update

30 December 2026; performed on `development`. No staging, commit, push, merge, deployment or history changes.

## Finding and scoped fix

GitHub Actions reported moderate advisory [GHSA-p9q2-3w37-w9wr](https://github.com/advisories/GHSA-p9q2-3w37-w9wr), affecting minimatch 11.0.0 through 11.0.24; the first patched release is 11.0.25.

`npm.cmd explain minimatch` identified the vulnerable shared 11.0.23 copy through:

- `eslint@10.17.0` → `minimatch@^11.0.5`.
- `eslint@10.17.0` → `@eslint/config-array@0.23.7` → `minimatch@^11.0.5`.
- `@eslint-react/eslint-plugin@5.30.10` → `@typescript-eslint/utils@8.77.0` → `@typescript-eslint/typescript-estree@8.77.0` → `minimatch@^11.0.1`.

The separate `serve@14.2.8` → `serve-handler@6.1.7` → `minimatch@3.1.5` chain is outside this advisory and remains unchanged.

The live-registry `npm.cmd audit fix --dry-run --json --prefer-online` proposed exactly two compatible transitive patches. Applied that reviewed resolution with `npm.cmd audit fix --package-lock-only --ignore-scripts --prefer-online`, without force:

| Lockfile entry                    | Before  | After   |
| --------------------------------- | ------- | ------- |
| `minimatch`                       | 11.0.23 | 11.0.31 |
| `@isaacs/nonrecursive-glob-match` | 1.1.11  | 1.1.14  |

Minimatch 11.0.31 satisfies all existing parent ranges and requires its helper at `^1.1.14`. This uses npm's compatible patch resolution without adding a direct dependency or override. Only those two package entries changed: versions, registry URLs, integrity values and the helper requirement. The root lockfile entry and `package.json` are byte-for-byte unchanged. No unrelated dependencies, portfolio files, resume, design, framework helpers, runtime pins, tests or CI security checks changed.

## Executed validation

Runtime: Node 24.24.0 and npm 11.21.3, selected by prepending `D:\portfolio\.cache\runtime\node-v24.24.0-win-x64` to PowerShell `PATH`. Next.js 16.5.3; ESLint 10.17.0; Prettier 3.10.3; Playwright 1.66.1.

- `npm.cmd ci --prefer-online`: PASS, 274 packages installed, 281 audited.
- `npm.cmd audit --audit-level=low --prefer-online`: PASS, zero vulnerabilities, including development dependencies.
- `npm.cmd run lint`: PASS, zero warnings; exercises the affected ESLint matching/configuration paths.
- `npm.cmd run format:check`: PASS.
- `npm.cmd run build`: PASS; production static export, with `NEXT_TELEMETRY_DISABLED=1`.
- `npm.cmd run test:e2e:chromium -- tests/e2e/smoke.spec.js --workers=1 --retries=0`: PASS, 1/1, zero retries, 12.1 seconds, served from `out/` on port 4173. Checks page, styles, local image, missing-asset behavior and browser errors.
- `npm.cmd ls minimatch @isaacs/nonrecursive-glob-match --depth=5`: PASS; patched shared tooling copy and unchanged preview-server copy confirmed.
- `git diff --check` and structural before/after lockfile comparison: PASS; exactly two changed package entries and unchanged manifest.

The initial sandbox registry view was stale: the dry run incorrectly reported no advisory and querying 11.0.25 returned 404. Fresh registry access outside the network sandbox reproduced the moderate finding and supplied patched metadata. The applied fix, clean installation and final zero-vulnerability audit used live registry access. Builds and browser tests ran outside the sandbox to permit child-process launches. Detailed dry-run/explanation outputs and before-file copies remain ignored under `.cache/minimatch-security/`.

The changed dependencies are development tooling. The lint/build checks and existing static-export smoke test cover this scope; full responsive, accessibility, cross-browser and Lighthouse suites were not repeated. Hosted Actions verification remains pending the user's manual Git operations.

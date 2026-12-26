# 01 — Project overview

Status: Phase 3 UI implementation and owner-requested refinements complete as of 26 December 2026. Current navigation/project/SEO/motion changes and 23-test Chromium results are in [15](15-phase-3-refinements.md); the initial implementation remains in [14](14-phase-3-implementation.md). Firefox/WebKit limits remain open. Phase 4 and publication require explicit approval.

## Purpose and audience

Build a modern single-page portfolio for Berlin Jino, a Full Stack Developer with 3+ years of professional experience as of 25 December 2026. Recruiters, hiring managers and potential clients should be able to understand his experience, distinguish team contributions from independent project ownership, inspect public work and contact him by email or professional profiles.

Success means accurate content, faithful implementation of the approved Midnight & Violet design, readable layouts across devices and a tested static site ready for GitHub Pages. Lighthouse category targets are 95+; they require measurement and are not guaranteed outcomes.

## Authorized work and deliverables

Phase 1 delivered the eleven requested documents, root README and AGENTS.md, input analysis, technical decisions, missing assets, conflicts, testing approach and implementation sequence. The [reference audit](12-reference-audit.md) preserves its evidence. The owner approved that package and explicitly authorized Phase 2 initialization only.

Phase 2 established the approved foundation. The owner then approved Phase 2 and authorized Phase 3: all sections, centralized data, reusable components, local licensed assets, interactions, seven-width Chromium checks, screenshots and a working preview. This is complete; stop before Phase 4 optimization. No remote, push or deployment is authorized.

## Planned product scope

1. Sticky header with desktop and accessible mobile section navigation.
2. Hero with supplied portrait, introduction, work navigation, social links and approved résumé download.
3. About section with education and location.
4. Professional experience at 4Labs Technologies.
5. Six professional project cards with accurate contributions.
6. Prominent David Welding Works independent project with complete lifecycle ownership.
7. Technical skills grouped without proficiency percentages.
8. Contact through email, GitHub and LinkedIn.
9. Footer with navigation and Back to Top.

The ten sections listed in the brief are preserved conceptually; education/location are contained in About, consistent with the references. The page has seven primary section anchors plus `#top`.

The planned stack is Next.js App Router, React, JavaScript, Tailwind CSS, static generation/export, npm, ESLint, Prettier, Playwright, GitHub Actions and GitHub Pages. Runtime backends, databases, authentication, API routes, CMS, contact forms, AI integration and unapproved tracking are excluded.

## Inputs and precedence

The pasted development brief and subsequent Phase 2 approval are the user's instructions. The desktop HTML is authoritative for design and detailed content; tablet/mobile HTML guide responsive layouts. Embedded scripts are prototype details. The portrait is approved for optimized WebP conversion with natural proportions preserved and an adapted container. No résumé is explicitly supplied or approved.

The brief and approved follow-up govern personal facts, restrictions and placeholder corrections. Retain reference wording and complete content across devices. Missing `(1).html` is no longer a blocker. Display Full Stack Developer without an additional designation label. Preserve supplied URL records; hide NearShop/Orange Insurance website actions if still unavailable at release, retaining their project information. See [approved decisions](11-implementation-plan.md#review-decisions).

## Delivery gates

| Gate                         | Evidence needed                                                                                | Current state                                                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Documentation review         | Requirements, design extraction, architecture, plan and decisions                              | Approved 25 December 2026                                     |
| Initialization authorization | Phase 2 tooling, scaffold, local Git and minimal validation                                    | Approved; results in [13](13-phase-2-initialization.md)       |
| UI development authorization | Explicit Phase 3 approval after initialization report                                          | Approved and completed; current implementation evidence in 14 |
| Release candidate            | Accurate content, approved résumé, URL resolution, successful export and recorded tests/audits | Not started                                                   |
| Publication                  | Explicit authorization for remote creation, pushes and deployment                              | Not authorized                                                |
| Live verification            | HTTPS, assets, PDF, links, navigation and metadata checked on production                       | Not started                                                   |

## Main constraints

No approved résumé remains a release blocker. Reference authority, complete responsive content, natural-ratio portrait container, title display and unavailable-link policy are resolved by D-01–D-06. Release-time URL/manual profile checks, later full-product validation and explicit Phase 4/publication approvals remain. Use the pinned project-local Node runtime and Windows npm `.cmd` shims; see [14](14-phase-3-implementation.md). Never invent replacement URLs.

# 05 — Design system

Status: approved design baseline with D-01–D-04 recorded on 25 December 2026. Desktop is authoritative; tablet/mobile guide responsive composition, with complete content retained. Phase 3 implements the layouts/local typography and includes rendered reference comparisons. See [14](14-phase-3-implementation.md) for measured values, screenshots and approved adaptations; pixel-identical rendering is not claimed.

## Visual direction and tokens

Theme: Midnight & Violet. Preserve hierarchy, spacing, section alternation, subtle borders, restrained gradients, rounded cards, button styling and typography. Do not add new decorative compositions, project screenshots, excessive animation or generic imagery.

| Reference token         | Value     | Use                                     |
| ----------------------- | --------- | --------------------------------------- |
| surface                 | `#101019` | Main background                         |
| surface-container-low   | `#161622` | Alternating sections and inset surfaces |
| surface-container       | `#1C1C2B` | Cards and secondary actions             |
| accent                  | `#A78BFA` | Eyebrows, highlights, focus             |
| primary                 | `#7C3AED` | Primary actions                         |
| on-primary / on-surface | `#F5F3FF` | Button/primary text                     |
| primary-hover           | `#6D28D9` | Primary hover                           |
| primary-container       | `#241E3D` | Hero/featured gradients                 |
| on-primary-container    | `#EDE9FE` | Text on tinted surfaces                 |
| on-surface-variant      | `#B5B2C5` | Body/secondary text                     |
| muted                   | `#9491A8` | Dates and minor labels                  |
| outline                 | `#303044` | Decorative borders/dividers             |
| outline-subtle          | `#1C1C2B` | Very subtle separators                  |

Centralize these as CSS theme variables mapped to Tailwind utilities; do not scatter near-identical colors across components.

## Typography

Headings/display/titles: Space Grotesk, weights 600/700. Body/labels: Inter, weights 400/500/600. Reference mono labels: JetBrains Mono, weight 500. The brief names the first two families; retaining the reference's third family is a documented minor fidelity decision. Self-host licensed WOFF2 files, preserve license notices and use `font-display: swap` with suitable fallbacks.

| Token              | Size / line height | Weight | Letter spacing |
| ------------------ | ------------------ | ------ | -------------- |
| display-lg         | 64 / 72 px         | 700    | -1.5 px        |
| display-lg-mobile  | 32 / 40 px         | 700    | -0.5 px        |
| headline-lg        | 36 / 44 px         | 600    | -0.75 px       |
| headline-lg-mobile | 28 / 36 px         | 600    | -0.5 px        |
| headline-md        | 24 / 32 px         | 600    | -0.25 px       |
| title-lg           | 20 / 28 px         | 600    | 0              |
| body-lg            | 18 / 28 px         | 400    | 0              |
| body-md            | 16 / 26 px         | 400    | 0              |
| body-sm            | 14 / 22 px         | 400    | 0              |
| label-lg           | 14 / 20 px         | 600    | 0              |
| mono-label         | 12 / 16 px         | 500    | 1.2 px         |

Use these actual values rather than assuming same-named Tailwind built-ins have matching measurements. The tablet reference uses 64 px display text above its `sm` breakpoint; verify wrapping at 768 px before changing it.

## Spacing, shape and motion

Spacing scale: 4, 8, 16, 24 and 32 px. Section tokens: 64 and 96 px. Mobile source sections generally use 32 px vertical padding; tablet uses 64 px; desktop uses 96 px. Horizontal padding is 16 px on mobile and 24 px on tablet/desktop. The centered desktop/tablet outer container has a 1200 px maximum **including** horizontal padding, leaving 1152 px inner content at maximum width.

Radius tokens: small 4 px, default 8 px, medium 12 px, large/card 16 px and pill 9999 px. Borders are generally 1 px. Cards use reference-specific 16/24/32 px padding rather than a universal new spacing value.

The owner's Phase 3 refinement updates state changes to 200 ms ease-out and surface entry to 360 ms `cubic-bezier(0.2, 0, 0, 1)`. IntersectionObserver triggers one-time opacity/10 px upward reveals; project/skill cards use 0/60/120 ms delays. Mobile disclosure opens in 240 ms and closes in 200 ms, with immediate accessibility-state changes. Hover cards lift only 2 px on hover-capable devices. Reduced motion disables reveal/menu animations, hover movement and smooth scrolling. Base content is visible without JavaScript; no animation library, autoplay loop, parallax or layout-affecting transition is used. See [15](15-phase-3-refinements.md).

## Layout observations and proposed adaptations

| Area                  | 390 px reference                                                    | 768 px reference                            | 1440 px reference                                                     |
| --------------------- | ------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------- |
| Navigation            | Brand, compact Resume action, 44 px menu trigger, inline disclosure | Full compact navigation and Resume          | Full navigation and Download Resume, 80 px header                     |
| Hero                  | Name/role, portrait, tagline/body, stacked full-width actions       | 7/5 split, portrait right, wrapping actions | 7/5 split, portrait right, max 400 px image frame                     |
| About                 | Text, compact education, inline location                            | Text with two education/location cards      | 7/5 text and stacked education/location cards                         |
| Experience            | One card, compact list                                              | One card, two-column responsibility list    | Timeline border/dot and detailed card                                 |
| Professional projects | One-column short cards                                              | Two-column short cards                      | Two-column detailed contribution cards                                |
| Independent work      | Short featured description and compact lifecycle                    | Featured description and lifecycle          | Prominent tinted panel, ownership badge, full contributions and tools |
| Skills                | Four text groups                                                    | Four cards in two columns                   | Eight detailed cards in two columns with logos/icons                  |
| Contact               | Stacked links                                                       | Three columns                               | Detailed introduction and three cards                                 |
| Footer                | Compact branding and Back to Top                                    | Compact footer                              | Branding, navigation, social links and Back to Top                    |

The sources are separate fixed-target prototypes, not one complete responsive implementation. Their `sm`/`md`/`lg` transitions differ. Proposed implementation: mobile disclosure below 768 px, compact navigation from 768 px, larger desktop spacing from 1024 px; review actual fit at 768/1024 and nearby widths. Preserve reference compositions at 390/768/1440 and adapt 320/375/1920 without arbitrary fixed page widths or heights.

Approved D-02 requires full detailed content at every viewport. The owner accepted the resulting longer mobile/tablet presentation relative to the abbreviated references. Use one content model and semantic markup, avoiding duplicate hidden desktop/mobile sections and conflicting IDs. Preserve mobile portrait ordering through layout structure, not duplicate image downloads or screen-reader order confusion.

## Portrait and icons

The supplied portrait is a PNG, 1091 × 1154 px, 1,466,991 bytes, approximately 0.945:1. Each reference uses a 4:5 frame and `object-cover`, approximately 0.8:1. Filling that frame would crop the supplied photograph. Stretching would distort it. Neither satisfies preservation of the full supplied appearance.

Approved D-03: adapt the container to the photograph's **natural 1091:1154 aspect ratio**, with width responsive and height automatic. The prior fixed 4:5 containment proposal is superseded. Encode an optimized lossless local WebP without resizing, cropping, retouching, recoloring, background replacement or generative modification. Check dimensions and decoded pixels against the approved source. Review the natural-ratio result at target sizes during future UI implementation. Conversion evidence is recorded in [13](13-phase-2-initialization.md).

Use local recognizable technology SVGs and small inline UI icons; preserve visible labels. Decorative icons use `aria-hidden`; standalone icon links have accessible names. The references rely on Google-hosted fonts, Material Symbols and a remote portrait; these are prototype delivery choices to replace with local assets, not runtime requirements. Keep appropriate license notices.

## Accessibility observations

Calculated from solid source hex values using relative luminance on 25 December 2026; these are token calculations, not rendered-page audits:

| Pair                              | Contrast        |
| --------------------------------- | --------------- |
| Primary text on primary button    | 5.20:1          |
| Accent on main surface            | 6.95:1          |
| Secondary text on main surface    | 9.13:1          |
| Muted text on main surface / card | 6.19:1 / 5.50:1 |
| Outline on main surface / card    | 1.47:1 / 1.31:1 |

Text pairs above meet normal-text contrast requirements on those solid backgrounds. Thin outline borders are decorative and cannot be the sole essential interactive boundary or focus indication. Validate gradients, hover/focus, disabled states and real rendered text separately. Add visible accent focus rings and usable target sizes without redesigning the palette.

## Visual acceptance

During testing, render references and implementation in the same browser, viewport and font conditions; wait for fonts/images. Capture 390, 768 and 1440 px comparisons, plus all required responsive widths. Account for approved content, portrait and placeholder corrections explicitly. Do not label source inspection or token extraction as a completed screenshot comparison.

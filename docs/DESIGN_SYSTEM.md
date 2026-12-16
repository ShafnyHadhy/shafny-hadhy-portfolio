# Studio design system

Sprint 03 establishes the shared visual language for Shafny Hadhy’s portfolio. Engineering Studio and Systems Engineer describe the creative direction. The public headline is Software Engineer. Associate Software Engineer is the current employment title.

Use the work itself as evidence. Show original screenshots and scoped contributions. Keep the interface calm, with warm neutral surfaces, crisp alignment, numbered sections, restrained registration marks on the portrait and a single orange accent. Avoid terminal decoration, skill percentages, constant movement and invented product imagery.

## Tokens and contrast

[Semantic variables](../src/styles/tokens.css) are the source of truth. Tailwind maps these names through [tailwind.config.js](../tailwind.config.js). Use utilities such as `text-muted`, `bg-surface` and `border-interactive`, or consume the same variables directly. The root defaults to light. The `.light` and `.dark` classes allow scoped examples in the development showcase.

| Variable | Studio Light | Studio Dark |
|---|---|---|
| `--background` | `#F6F5F0` | `#101318` |
| `--surface` | `#FFFFFF` | `#191E26` |
| `--elevated` | `#ECEBE6` | `#222832` |
| `--foreground` | `#191B1F` | `#F1F2F4` |
| `--muted` | `#62666D` | `#A1A8B3` |
| `--border` | `#DAD9D3` | `#303741` |
| `--accent` | `#C4421A` | `#FF8055` |
| `--accent-ink` | `#AC3613` | `#FF916B` |
| `--on-accent` | `#FFFFFF` | `#101318` |
| `--hover` | `#AB3514` | `#FF996F` |
| `--active` | `#912B0C` | `#FFB394` |
| `--focus` | `#AC3613` | `#FF996F` |
| `--interactive` | `#77797D` | `#828C9B` |
| `--success` | `#226548` | `#78D5A8` |
| `--warning` | `#88500D` | `#F0BD72` |
| `--error` | `#A7272E` | `#FFA1A1` |
| `--selection` | `#FFD8C5` | `#633621` |
| `--disabled` | `#585E65` | `#A1A8B3` |
| `--code` | `#ECEBE6` | `#0C0F13` |
| `--code-ink` | `#252931` | `#E1E6ED` |

Use the base border for decoration and grouping. A control that needs an outline to be recognizable uses the stronger interactive border. Orange on the light elevated surface measures 4.25 to 1, below the normal-text minimum. Use accent-ink for small accent text. Reserve the unmodified accent for fills, large punctuation and graphic marks. Use on-accent for primary button text. Status indicators pair text with color. Use a 3px focus outline with 4px offset, inset inside the mobile menu.

Measured WCAG contrast ratios, rounded to two decimal places, are shown below. Tests use unrounded ratios with minima of 4.5 for text and 3 for controls and focus.

| Pair | Light | Dark |
|---|---:|---:|
| foreground / background | 15.80 | 16.61 |
| muted / background | 5.28 | 7.77 |
| muted / elevated | 4.83 | 6.18 |
| on-accent / accent | 5.07 | 7.51 |
| accent-ink / elevated | 5.35 | 6.71 |
| interactive / elevated | 3.65 | 4.36 |
| focus / background | 5.85 | 8.90 |
| code-ink / code | 12.22 | 15.31 |
| foreground / selection | 13.04 | 9.01 |

[Contrast tests](../tests/unit/contrast.test.ts) evaluate 33 pairs per theme, including disabled text, hover, active, success, warning and error states. This does not measure every intermediate transition frame or replace manual assistive technology testing.

## Type

The `geist` package provides local variable WOFF2 files through `next/font/local`. Geist Sans carries headings, controls and reading text. Geist Mono is reserved for labels, tags, numbers and code. Font size uses rem-based clamps with a viewport term. The following values use a 16px root.

| Role | Fluid range in px | Line height | Weight |
|---|---:|---:|---:|
| Display | 38–80 | 1.04 | 600 |
| Page title | 36–64 | 1.15 | 600 |
| Section heading | 28–44 | 1.15 | 600 |
| Project heading | 21–27 | 1.15 | 600 |
| Body | 16–18 | 1.65 | 400 |
| Supporting text | 14–16 | 1.65 | 400 |
| Technical label | 11–13 | 1.5 | 500 |
| Code | 13–15 | 1.65 | 400 |

Heading tracking runs from −0.055em for display and page headings to −0.045em for sections and −0.035em for project headings. Technical labels use 0.07em. Body copy uses normal tracking.

## Layout and components

- Use `Container` for a centered 1280px maximum with gutters from 16 to 80px. Keep long-form content within 760px.
- Use `Section` for homepage regions and `SectionHeading` for numbered h2 headings. Preserve fragment IDs and programmatic focus targets. The decorative index is hidden from assistive technology.
- Use a four-column mobile grid. The introduction changes to twelve columns at 768px. Split content sections and study navigation move into desktop layouts at 960px. Cards flow in one column below 768px and two above it. Size sections by content.
- The base unit is 4px, with recurring spaces of 4, 8, 12, 16, 24, 32, 48, 64 and 96px. Section spacing scales from 56 to 96px. Use 8px control and 12px card radii.
- Use `Button` for actions and `LinkButton` for navigation or downloads. Use native disabled buttons and visible keyboard focus. Keep standalone interactive targets at least 44px tall.
- `Card`, `ProjectCard`, `TechnologyTag` and `StatusIndicator` organize project records without changing ownership or availability claims. Native details expose supporting information. The study sidebar stays in normal document order on narrow screens.
- `CodePanel` and `DiagramFrame` are reference components in the development showcase. Keep code keyboard-scrollable. Future diagrams require text equivalents.
- The shared header uses the provisional **shafny.** wordmark with existing page and section destinations. The mobile disclosure opens below 960px, moves focus to its first link and returns focus to the trigger on Escape. Without scripting, links remain available. Keep the skip link first.

## Theme and motion

The native theme selector offers Light, Dark and System. `next-themes` sets the root class and native color scheme before hydration, stores the preference under `theme` and follows OS changes in System mode. The selector reserves the same space in all modes. Theme changes use color properties only.

| Interaction | Duration |
|---|---:|
| Button feedback | 140ms |
| Card border and disclosure icon | 200ms |
| Manual theme change | 200ms |
| Mobile menu opening | 240ms |
| Section target marker | 420ms |
| Diagram frame | 400ms |

Use CSS for these transitions. Reduced motion removes transitions and keyframes, including section marker movement. The content itself is visible without animation. Reserve Motion for future interactions that justify the runtime. Avoid scroll hijacking, cursor effects, parallax and perpetual animation.

## Local review

Run `npm run dev` and visit [the development showcase](http://localhost:3000/#design-system). Switch themes from the header. This fragment selects a development-only component. Production has no showcase page or sitemap entry.

Run `npm run test:e2e -- --config playwright.review.config.ts` with Chromium installed to recreate the ignored screenshots in `review/sprint-03/`. The review server uses loopback port 3211. Production regression tests use port 3210 after a build.

## Deferred design decisions

The profile introduction is a foundation example. Final hero composition, the interactive engineering map, flagship layouts, Lab links and later portfolio experiences remain separate roadmap work. Do not expose unfinished routes. The existing social card still says Full-Stack Developer. Replace it with an owner-reviewed Software Engineer asset during final branding.

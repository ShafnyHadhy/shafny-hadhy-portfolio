# Studio design system

Sprint 03 establishes the shared visual language for Shafny Hadhy’s portfolio. Engineering Studio and Systems Engineer describe the creative direction. The public headline is Software Engineer. Associate Software Engineer is the current employment title.

Use the work itself as evidence. Show original screenshots and scoped contributions. Keep the interface calm, with warm neutral surfaces, crisp alignment, numbered sections, restrained registration marks around the System Explorer and a single orange accent. Avoid terminal decoration, skill percentages, constant movement and invented product imagery.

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
- Use a four-column mobile grid. The introduction changes to twelve columns at 960px. Split content sections and study navigation move into desktop layouts at 960px. Cards flow in one column below 768px and two above it. Size sections by content.
- The base unit is 4px, with recurring spaces of 4, 8, 12, 16, 24, 32, 48, 64 and 96px. Section spacing scales from 56 to 96px. Use 8px control and 12px card radii.
- Use `Button` for actions and `LinkButton` for navigation or downloads. Use native disabled buttons and visible keyboard focus. Keep standalone interactive targets at least 44px tall.
- `Card`, `ProjectCard`, `TechnologyTag` and `StatusIndicator` organize project records without changing ownership or availability claims. Native details expose supporting information. The study sidebar stays in normal document order on narrow screens.
- `CodePanel` and `DiagramFrame` are reference components in the development showcase. Keep code keyboard-scrollable. Future diagrams require text equivalents.
- The shared header uses the provisional **shafny.** wordmark with existing page and section destinations. The mobile disclosure opens below 960px, moves focus to its first link and returns focus to the trigger on Escape. Without scripting, links remain available. Keep the skip link first.

## Theme and motion

The single theme button shows the next action. A moon switches Studio Light to dark, and a sun switches Studio Dark to light. Its accessible name follows the action. The button reserves 44px and remains disabled through hydration. CSS derives icon visibility from the root class set by `next-themes` before paint. A fresh browser follows the OS until the first click. Manual choices persist under `theme`. Existing stored system preferences still follow the OS. There is no visible System control.

### Navigation

The header sticks to the top. An observed document-start marker turns on a translucent surface and border after scrolling. The primary links use `aria-current="location"` and an animated underline. An IntersectionObserver watches a narrow band below the header. Work covers the archive and study routes. About covers Experience and Toolkit. A page-end marker activates Contact even when that short section cannot reach the tracking band. Above Work the header has no active item.

Use native fragment links for the main sections and respect the root smooth-scrolling preference. Content targets reserve the header height plus 16px via scroll margins. Keep that offset off the sticky controls themselves. The study sidebar has its own offset. Explicit list restoration always uses instant positioning. The mobile disclosure moves focus to Work, supports outside dismissal and restores focus to its trigger on Escape.

### Motion architecture

Sprint 04.2 keeps the section markup server-rendered. [HomeMotion](../src/features/home/HomeMotion.tsx) registers entrance observers and [bounded scroll effects](../src/features/home/ScrollEffects.ts). The [stylesheet](../src/styles/motion.css) owns masking, easing and SVG timing. The existing Framer Motion library was evaluated for layout projection, staggered variants and scroll values. These interactions use native masks, a local progress value and a short Web Animations transition on list changes, so the homepage does not import a second orchestration layer.

- Mask one semantic text source. Move the inner line past a clipped outer edge. Keep the headline’s accessible name in sync with the typed source and use no duplicate heading or decorative split-text copy.
- Reveal body targets once. Watch large project visuals separately at 18% intersection so the mask opens within the reading area. Other elements start when they enter. Keep final text and evidence in the HTML even without animation.
- Register a passive scroll listener only while stories or Experience intersect. Measure visible rectangles together once per requested frame, then write local progress between zero and one. Use that value for image depth, the feature index and the experience rail. Scroll direction directly controls these effects. No pinned content or custom scrolling.
- Animate the displacement of retained filter results from their previous rectangles. Mask new results. Preserve direct history restoration and avoid animating old scroll coordinates. Native supporting-project disclosures use intrinsic size transitions where supported. Toolkit disclosures retain native sizing and animate their interior.
- Honor reduced motion in CSS and JS. Disconnect viewport effects, skip layout animations, avoid pointer tracking and remove ambient timers. The drawing and controls remain usable. Provide instant full request summaries.

| Interaction | Timing |
|---|---|
| Headline line masks | 720ms, 105ms apart |
| Supporting text | 490ms by phrase with 80ms stagger |
| Punctuation and CTA | 440ms and 550ms |
| Section title and index | 620ms and 460ms |
| Project titles | 690ms horizontal wipe |
| Job Board and CocoSmart masks | 850ms iris and 820ms shutter |
| Filter movement | 400ms |
| Supporting detail size | 340ms where supported |
| Theme icon and navigation marker | 300ms and 320ms |
| Mobile links | 260ms with 50ms stagger |
| Closing headline and rule | 760ms and 620ms |

## Local review

Run `npm run dev` and visit [the development showcase](http://localhost:3000/#design-system). Switch themes from the header. This fragment selects a development-only component. Production has no showcase page or sitemap entry.

Run `npm run test:e2e -- --config playwright.review.config.ts` with Chromium installed to capture the current development showcase and route layouts under `review/sprint-03/` (this will overwrite the earlier review images). The review server uses loopback port 3211. Production regression tests use port 3210 after a build.

## Homepage composition

See [the blueprint](HOMEPAGE_BLUEPRINT.md) and [homepage styles](../src/styles/home.css). The portrait belongs only in About, capped at 192px. The hero uses a seven-column introduction and five-column technical drawing from 960px. The name and role open the h1. Set the two headline lines in Geist Sans with −0.055em tracking. The narrow layout uses viewport-relative type so both statements fit. At 640–959px place the inspector beside the drawing below the copy. Phones place the inspector beneath the drawing. Work, Lab, About and Contact occupy the main navigation. About also links to Toolkit and Experience.

Use isometric planes with neutral strokes on the drafting grid. The active plane, connector and underlined label share the accent. Four native buttons provide touch, tab, arrow and activation controls. A request can be started or stopped manually. Animate a single connector for 500ms inside each 900ms step. Keep the deployment path dashed and separate. Under reduced motion present the complete trace immediately. A one-time illustrative pulse follows the two synchronous connectors out and back on entry. Occasional packets can follow after 6.5 seconds of inactivity. Pause them with the drawing control. Scheduling is disabled during manual simulation, below 30% drawing visibility, while the document is hidden and under reduced motion. It never changes the selected layer, inspector text or manual playback state. Focus, pointer or keyboard interaction dismisses the introduction. The dashed infrastructure link carries no request indicator. The manual simulation never automatically replays.

Follow the opening with a row of capabilities and example links. Reserve the large surface for the first case study. Place the secondary studies on open ground and use horizontal rules for supporting disclosures. Give the Lab introduction a full-width elevated ground. Preserve the existing section fragment entrance marker. Use six expandable capability panels with technical icons, technology references, practical context and evidence links. Keep the contact accent separate from the email copy status.

After a production build run `npm run test:e2e -- --config playwright.home.config.ts` to refresh the ignored homepage review set in `review/sprint-04/` using port 3212. This command checks interaction before capture and verifies theme backgrounds. No production showcase route exists.

Run `npm run test:e2e -- --config playwright.motion.config.ts` after a production build for the Sprint 04.1 recordings and screenshots in `review/sprint-04.1/`. The Playwright review server uses loopback port 3213. Run separately from the main suite, which clears its test output directory.

Use `npm run test:e2e -- --config playwright.creative.config.ts` after a production build for the current Sprint 04.2 recordings, screenshots and local performance probes. Use the same loopback port separately from the previous motion review. See [the completion report](SPRINT_04_2.md) for measurements and the review inventory.

## Deferred design decisions

Do not expose unfinished routes. The existing social card still says Full-Stack Developer. Replace it with an owner-reviewed Software Engineer asset during final branding.

## Engineering documents · Sprint 05

A split introduction pairs the project question and actions with a dotted schematic. Job Board follows the API layers, CareBridge branches into services and CocoSmart splits checkout into two writes. These are logical views. Service boundaries do not establish hosting boundaries. At narrow widths the diagram follows the introduction and the stage selector moves above its explanation.

Use semantic ink and surface inversion for a selected node, a separate focus outline and a short path draw. The inspector reserves the tallest explanation in its grid cell. Use the existing reduced-motion reset. Keep the wide reading column, numbered headings and sticky index on desktop. In the archive an accent edge distinguishes the three studies. Ownership and implementation labels remain distinct from hosting status.

The homepage introduction uses a 32em maximum paragraph measure so font substitution cannot change the width through the zero glyph.



## Engineering Lab · Sprint 06

The landing page uses open editorial rows, numbered experiments and dotted preview surfaces. Native questions reveal the consequence of a missing token or a cache hit. In the workspaces a single dividing rule separates input from inspection. At 55rem or below, controls precede results and an inline link points to the latest output.

Use the existing Studio tokens, Geist Sans controls and Geist Mono for URLs, data and counts. The request trace highlights stages in order and names any rejected operation. Only a read produces a cache packet. Every path has a text equivalent. Finite CSS effects are keyed to the current operation. Repeated actions replace pending motion. Reduced motion keeps the final path and all results visible immediately.

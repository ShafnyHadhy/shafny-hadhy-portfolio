# Design system

Engineering Studio + Systems Engineer: editorial clarity, technical precision, restrained warmth. No generic terminal cosplay, excessive glow, skill percentages or decorative animation. Design should foreground evidence of engineering work.

| Token | Light | Dark |
|---|---|---|
| background | #F6F5F0 | #101318 |
| surface | #FFFFFF | #191E26 |
| elevated | #ECEBE6 | #222832 |
| foreground | #191B1F | #F1F2F4 |
| muted | #62666D | #A1A8B3 |
| border | #DAD9D3 | #303741 |
| accent | #C4421A | #FF8055 |

Use semantic CSS variables, system preference with persisted override, no startup flash. Verify WCAG AA text contrast and interactive boundaries; add separate on-accent/focus/status tokens as required. Proposed typography: Inter for body, Inter Tight for display, system monospace for technical labels. Proposed spacing scale 4/8/12/16/24/32/48/64/96px; max content width 1280px; reading width 72ch. Use restrained borders and 8–16px radii. These are initial defaults, not tested visual specifications.

## Desktop
At wide widths use a 12-column grid, hero split roughly 7/5: headline and evidence-oriented introduction on left, interactive engineering map on right. Navigation: wordmark, Projects, Lab, About, theme and résumé. Three flagship showcases with generous visual space, architecture or authentic screenshots, contribution and direct case-study links. Capabilities link to supporting work. Lab previews, experience/research, about/contact, footer follow.

## Mobile
Single-column reading order; headline and CTAs before map. Compact accessible navigation. Stack showcases, no hover-only content, no horizontal page overflow. Diagrams must have text alternatives and usable narrow layouts. Test 320, 390, 768, 1024 and 1440px widths. Aim for 44px touch targets.

## Motion
Balanced: short 150–250ms interaction transitions and 250–400ms section transitions as initial defaults. Animate opacity/transform when useful; no mandatory intro or typewriter. Honor prefers-reduced-motion, avoid perpetual motion and layout shifts. Never hide essential content pending animation.

PASSED

# Batch 32 report: Foundations made right

All six parts are done and committed on branch batch-32, one commit per part (Parts 1 and 3 share a commit, see call 1). `git diff --stat main -- src/components/ui` prints nothing. `npm run check:merge -- 3410` is all clean (lint and rules, build on a cleared .next, type check, 88 block shots match their baselines). The server is running on 3410.

This finishes a first session that stopped at about 21:03 with nothing committed. Its uncommitted work was checked against the brief part by part and kept. Four things were changed:
1. The radius comment in globals.css gave the wrong reason for leaving some steps typed ("a third of 6 is not exact in calc"). It now gives the right one.
2. The States page scrolled sideways at 390 (the five button grid, the same on main). The grid now scrolls inside its own box at any width it does not fit, as a Table does, so the page never scrolls.
3. Two of its measurements were wrong and were redone: the demo name line counts (it read 14 lines for "Selection bar") and Previous and Next (it found no links).
4. The audit was redone read only against main.

## Checklist for Rui

Shots are in screenshots/batch32/shots, named page-width-mode.png. Each shot is the first screen at that size; the page scrolls inside the panel below it.

1. http://localhost:3410/foundations : the new Layout tile after Spacing. foundations-1440-day.png
2. http://localhost:3410/foundations/colour : the contrast under each swatch, the copy icon on each row, the Use list at the foot; switch to Night and the ratios change. foundations-colour-1440-day.png, foundations-colour-1440-night.png
3. http://localhost:3410/foundations/type : the line says 8 sizes; the Faces block names Inter and Geist Mono. foundations-type-1440-day.png
4. http://localhost:3410/foundations/size : the five named sizes under the buttons. foundations-size-1440-day.png
5. http://localhost:3410/foundations/corners : six steps, each with one real piece. foundations-corners-1440-day.png
6. http://localhost:3410/foundations/spacing : 32 replaces 64. foundations-spacing-1440-day.png
7. http://localhost:3410/foundations/layout : page width, breakpoints, App Shell's regions named. foundations-layout-1440-day.png, foundations-layout-1440-night.png
8. http://localhost:3410/foundations/states : the new line; at a phone width the button grid scrolls in its own box. foundations-states-1440-day.png
9. http://localhost:3410/foundations/focus : the Tokens row. foundations-focus-1440-day.png
10. http://localhost:3410/foundations/icons : type "arrow" in the filter, then click a tile. foundations-icons-arrow-1440-day.png
11. http://localhost:3410/foundations/elevation : thumb shadow, scrim, glass and grain rows. foundations-elevation-1440-day.png
12. http://localhost:3410/foundations/day-and-night : the paragraph on how the switch works. foundations-day-and-night-1440-day.png
13. http://localhost:3410/library/scroll-area : rules back between the rows, rows still 28. library-scroll-area-1440-day.png, library-scroll-area-1440-night.png
14. http://localhost:3410/library/scroll-progress : the same. library-scroll-progress-1440-day.png, library-scroll-progress-1440-night.png
15. http://localhost:3410/library/data-table : the shorter name "Full table, kept between visits". (Measured below, no shot.)

## Audit (recon, read only, against main before any change)

Read with `git show main:path`: CLAUDE.md, src/app/globals.css, src/app/foundations (page.tsx, [slug]/page.tsx, foundations.tsx, specimens.tsx, theme.ts), src/app/library/demos/row.tsx, src/components/search-index.ts and the nav orders, src/components/icons.tsx. Usage counted over src/components/ui (identical on main and this branch).

| Page | Said on main that the code contradicts | In globals.css for the subject, not shown | Shown tokens used by a piece | Done |
| --- | --- | --- | --- | --- |
| Colour | "Every token is a step on it": Day's page, card, popover, sheet, sidebar, tooltip and the text on Primary are #ffffff, which is not a step (the scale starts at 50, #fcfcfb). | --success, --success-ink, --warning, --warning-ink, --info, --scrim. Also not shown: --card, --popover-foreground, --sheet, --accent, --input, --ring, --halo, --tooltip and its two, --range, --popover-selected, --bubble-tint and its hover, --chart-1 to 5, the --sidebar-* family. | All 19 shown roles: yes. No piece uses --chart-1, 2, 4, 5 (only --chart-3, in Stat Card), --sidebar-primary, --sidebar-primary-foreground. | Line rewritten (white and one warm grey scale). Status colours with their inks, and the scrim, added as roles. Contrast in the browser for every row, Day and Night. A Copy Button on each row. A Use list. |
| Type | "One typeface, two sizes": two faces (Inter, and Geist Mono in Code Block and Snippet), and the page showed nine rows at seven sizes. Neither face was named. | --text-heading (18/24, Page Header's heading size); the mono face (--font-mono). | 12, 13, 16, 20, 24 and 32: yes. 40 (text-display-lg): no piece, only the Foundations tile. | Line counts the sizes from the rows shown (8). Faces block names Inter and Geist Mono. Heading 18 row added. Geist Mono block with two specimens. |
| Size | Nothing contradicted: Button xs 20, sm 24, default 28, lg 32; Input and Select default 28. | --size-row 30, --size-row-label 26, --size-pill 22, --size-thumb 22, --size-focus 1.5. Also single piece sizes (tick, step, beak, tooltip padding) and site sizes (page, stage, tile, code panel, nav): not this page's. | Yes (Button, Input Group). | The five named sizes added as rows, each drawn at its size, with the pieces that use it. Code panel lists them. |
| Corners | "Three radii": the theme has xs 2, sm 4, thumb 5, md 6, lg 6, xl 12, 2xl 16, 3xl 20, 4xl 24 and panel 6. "radius-md: Controls": Button, Input, Select and Toggle are rounded-lg (also 6); md is rows, badges, tabs and the small buttons. | xs, thumb, lg, 2xl, 3xl, 4xl, panel. | sm, md, xl: yes. | Every step a piece uses (xs, sm, thumb, md, lg, xl), each with one real piece. Line: six steps in use. Demo renamed (Part 6). |
| Spacing | "A short scale": spacing is open, any quarter step works (pieces use 0.75, 1.25, 2.75, 3.75, 7, 9, 12, 18). The page showed 64 (step 16), which no piece uses for padding or a gap, and left out 32 (step 8), used 8 times. | Nothing (the 4px step is Tailwind's own --spacing). | 2 to 40: yes. 64: no. | Line says 4px a step. 64 replaced by 32. Code panel follows. |
| States | "Tone shifts only, no edges or rings": pressed also sinks 1px (Button's active translate, shown on the page itself), and an invalid control adds a ring (aria-invalid on Button and the fields). | Nothing (the hover tokens are on Colour). | Yes (Button's own variants). | Line rewritten to match. |
| Focus | "Keyboard only, never after a click": true for buttons, marks, tabs and links. A field shows its edge and halo on any focus, a click too (its first row is a field). | --ring, --field-focus, --halo, --size-focus: values not shown. | Yes. | Line rewritten. A Tokens row with the four values, Day and Night. |
| Marks | Nothing. | --mark-edge, shown on Colour. | Yes (Checkbox, Radio Group, Switch). | No change. |
| Icons | Nothing ("16 grid, strokes always 1px" matches icons.tsx and the .icon rule). The page had only three size rows (14, 16, 24): no stroke or Button row, which the brief assumed. | 230 icons exported, 12 shown. | n/a | Stroke and In a Button rows added under the sizes, an icon only Button with its Tooltip, then the browser of all 230. |
| Elevation | "Overlay, over a dimmed page": the dim is not shown. | --thumb-shadow, --scrim, --blur-glass, --grain. (--blur-faint: a Motion drawing only, not a piece.) | Flat (Card's ring), Paper (shadow-paper), Overlay (Dialog's ring): yes. | Rows for the thumb shadow, the scrim, glass and grain, each naming where it is used. Code panel follows. |
| Day and Night | Nothing ("Night is never brighter than 300" holds for every Night token). | How the switch works was not said. | Yes. | One paragraph from layout.tsx and theme-toggle.tsx: the class on the root, the stored pick, the system setting until one is made, and .light for a Day sample. |

## Pairs below 4.5 that carry text

None. Every role that carries text is at 4.5 or more in Day and in Night (lowest: --destructive on the page in Day, 4.7; --cobalt in Day, 4.8). The rows below 4.5 are all lines or edges, not text: --border, --control-edge, --mark-edge (3.9 Day, 3.5 Night; aimed at 3:1 for an edge), --field-focus, --track, --popover-border. No colour was changed.

## Unused radius steps and materials

- Radius steps no piece uses: 2xl (one Library miniature only), 3xl (nothing), 4xl (nothing), panel (the site shell only). All left in the theme, off the Corners page.
- Materials: --blur-glass (Tooltip, Image Compare's labels) and --grain (Tooltip) are both used and both on Elevation. --blur-faint is used only by a Motion drawing, no piece; it is not a material on the brief's list and stays off the page.

## Measurements

### Check 1, guardrail
`git diff --stat main -- src/components/ui` prints nothing. tests/blocks, blocks/stage.tsx, the landing and /credits: no change either.

### Check 2, merge
`npm run check:merge -- 3410` on a cleared .next with NODE_OPTIONS=--dns-result-order=ipv4first: "check:blocks: 88 shots match their baselines", "check:merge: all clean", exit 0. Run three times, the last on the final commit.

### Check 3, routes
Day: 156 of 156 addresses 200 with no console errors. Night: 156 of 156. /foundations/layout is among them. /nope, /foundations/nope, /library/nope, /motion/nope, /blocks/nope: all 404.

### Check 4, radius (computed in the page)

| Step | Before, declared | Before, computed | After, declared | After, computed | Class in the built CSS | |
| --- | --- | --- | --- | --- | --- | --- |
| xs | 2px | 2px | 2px | 2px | 2px | same |
| sm | 4px | 4px | 4px | 4px | 4px | same |
| thumb | 5px | 5px | 5px | 5px | 5px | same |
| md | 6px | 6px | var(--radius) | 6px | 6px | same |
| lg | 6px | 6px | var(--radius) | 6px | 6px | same |
| xl | 12px | 12px | calc(var(--radius) * 2) | 12px | 12px | same |
| 2xl | 16px | 16px | 16px | 16px | 16px | same |
| 3xl | 20px | 20px | 20px | 20px | 0px | same |
| 4xl | 24px | 24px | calc(var(--radius) * 4) | 24px | 24px | same |
| panel | 6px | 6px | var(--radius) | 6px | 0px | same |

All identical. The class column reads 0px for 3xl and panel only because the built CSS has no rounded-3xl class (nothing uses it) and rounded-panel lives in the site shell's own CSS. 2, 4, 5, 16 and 20 stay typed: they are not whole multiples of 6, and a fractional multiplier would land a fraction off.

### Check 5, Colour contrast
Each ratio on the page next to an independent calculation in Node from the two computed colours (the tint and the scrim flattened over the page first). The page was loaded once in Day and once in Night; both runs gave the same numbers, 104 of 104 within 0.1, the largest difference 0.068 (the scrim in Night). The page shows ratios rounded down to one decimal so a ratio under 4.5 never reads 4.5.

| Token | Day: page | Day: independent | Day: diff | Night: page | Night: independent | Night: diff |
| --- | --- | --- | --- | --- | --- | --- |
| --foreground | 12.2 AA | 12.266 | 0.000 | 12.7 AA | 12.725 | 0.000 |
| --muted-foreground | 5.4 AA | 5.496 | 0.000 | 7.3 AA | 7.345 | 0.000 |
| --background | 12.2 AA | 12.266 | 0.000 | 12.7 AA | 12.725 | 0.000 |
| --primary | 12.2 AA | 12.266 | 0.000 | 12.7 AA | 12.725 | 0.000 |
| --primary-foreground | 12.2 AA | 12.266 | 0.000 | 12.7 AA | 12.725 | 0.000 |
| --secondary | 10.6 AA | 10.661 | 0.000 | 9.4 AA | 9.462 | 0.000 |
| --muted | 11.5 AA | 11.543 | 0.000 | 10.9 AA | 10.922 | 0.000 |
| --sidebar-hover | 11.2 AA | 11.244 | 0.000 | 10.9 AA | 10.922 | 0.000 |
| --popover | 12.2 AA | 12.266 | 0.000 | 10.9 AA | 10.922 | 0.000 |
| --popover-accent | 11.2 AA | 11.244 | 0.000 | 9.4 AA | 9.462 | 0.000 |
| --selected | 10.6 AA | 10.661 | 0.000 | 9.4 AA | 9.462 | 0.000 |
| --border | 1.2 below 4.5 | 1.204 | 0.000 | 1.3 below 4.5 | 1.345 | 0.000 |
| --control-edge | 1.6 below 4.5 | 1.607 | 0.000 | 1.5 below 4.5 | 1.589 | 0.000 |
| --mark-edge | 3.9 below 4.5 | 3.949 | 0.000 | 3.5 below 4.5 | 3.566 | 0.000 |
| --field-focus | 3.2 below 4.5 | 3.279 | 0.000 | 3.5 below 4.5 | 3.566 | 0.000 |
| --track | 1.1 below 4.5 | 1.151 | 0.000 | 1.3 below 4.5 | 1.345 | 0.000 |
| --popover-border | 1.2 below 4.5 | 1.296 | 0.000 | 1.3 below 4.5 | 1.364 | 0.000 |
| --scrim | 10.0 AA | 10.010 | 0.006 | 12.8 AA | 12.813 | 0.068 |
| --destructive | 4.7 AA | 4.765 | 0.005 | 5.7 AA | 5.704 | 0.008 |
| --destructive-ink | 5.5 AA | 5.619 | 0.046 | 5.3 AA | 5.405 | 0.026 |
| --success | 4.7 AA | 4.735 | 0.007 | 6.5 AA | 6.571 | 0.013 |
| --success-ink | 5.2 AA | 5.271 | 0.001 | 7.3 AA | 7.304 | 0.061 |
| --warning | 5.1 AA | 5.198 | 0.018 | 6.1 AA | 6.140 | 0.012 |
| --warning-ink | 5.8 AA | 5.861 | 0.049 | 6.9 AA | 6.913 | 0.043 |
| --info | 5.0 AA | 5.063 | 0.005 | 6.2 AA | 6.302 | 0.031 |
| --cobalt | 4.8 AA | 4.879 | 0.009 | 6.1 AA | 6.090 | 0.027 |

Copy on the Success ink row put "--success-ink" on the clipboard.

### Check 6, Icons
icons.tsx exports 230 icons; the page says "230 icons" with 230 tiles. Typing "arrow": "7 of 230 icons" (ArrowDownIcon, ArrowLeftIcon, ArrowLeftToLineIcon, ArrowRightIcon, ArrowRightToLineIcon, ArrowUpIcon, ArrowUpRightIcon). A click on ArrowUpIcon put "ArrowUpIcon" on the clipboard, the tile read "Copied" (Copy Button's own helper, useCopied, 1.5 seconds) and the live region said "ArrowUpIcon copied to the clipboard"; 1.7 seconds later the tile read its name again.

### Check 7, Layout reached
- Index tile click goes to /foundations/layout.
- Nav list: Colour, Type, Size, Corners, Spacing, Layout, States, Focus, Marks, Icons, Elevation, Day and Night; its link goes to /foundations/layout.
- Search "layout": first result Layout, Enter goes to /foundations/layout.
- Previous and Next: Layout shows Spacing and States; Spacing's Next and States' Previous both go to Layout.
- Region tags at 1440: Sidebar 256, Panel, Aside 360 (Strip); Rail 48, Panel (Rail). Every number on the page is read from a token, the default theme's breakpoints or the laid out App Shell: 1280, 1328, 24, 640, 768, 1024, 1280, 1536, 256, 360, 48.
- Demo rows on one left edge and names level: see check 9 (Layout: 4 rows, spread 0, names 6 down).

### Check 8, Part 6
Names at 1920 (line boxes of the name's text, name column 160 wide):

| Page | Name | Lines |
| --- | --- | --- |
| /foundations/corners | Nested corners: 12 = 6 + 6 | 1 |
| /library/action-bar | Selection bar | 1 |
| /library/data-table | Full table, kept between visits | 2 |
| /library/meter | Thresholds at 75 and 90 | 1 |
| /library/page-header | Top row of the app panel | 1 |
| /library/search-input | Expands on click or Tab | 1 |
| /library/toolbar | Formatting, one Tab stop | 1 |
| /library/toolbar | Dock, grows under the pointer | 2 |
| /motion/moving-highlight | Tabs, indicator and hover | 1 |

Scroll Area: 40 rows 28 high, 39 rules 1 high between them, colour rgb(234, 234, 233) = --border #eaeae9 (Separator, the piece the rows used before 31e). Scroll Progress: the same, 40 rows and 39 rules, and its second list 3 rows and 2 rules. Shots: library-scroll-area and library-scroll-progress, 1440 and 1920, Day and Night.

### Check 9, every Foundations page
Spread is the gap between the leftmost and rightmost demo left edge; offset is the name's first line minus the demo's top (6 is level with a 28 control's label; -28 below 768 is the name above its demo, as designed). Pages with 0 rows have no named demo rows.

| Width | Page | Rows | Spread | Offset | Page scrolls sideways | Something inside scrolls |
| --- | --- | --- | --- | --- | --- | --- |
| 1440 | /foundations | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/colour | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/type | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/size | rows 7 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/corners | rows 7 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/spacing | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/layout | rows 4 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/states | rows 1 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/focus | rows 4 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/marks | rows 3 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/icons | rows 7 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/elevation | rows 4 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 1440 | /foundations/day-and-night | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 820 | /foundations | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 820 | /foundations/colour | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 820 | /foundations/type | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 820 | /foundations/size | rows 7 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 820 | /foundations/corners | rows 7 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 820 | /foundations/spacing | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 820 | /foundations/layout | rows 4 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 820 | /foundations/states | rows 1 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll div |
| 820 | /foundations/focus | rows 4 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 820 | /foundations/marks | rows 3 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 820 | /foundations/icons | rows 7 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 820 | /foundations/elevation | rows 4 | spread 0 | offsets 6 | page x-scroll false | inner x-scroll none |
| 820 | /foundations/day-and-night | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 390 | /foundations | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 390 | /foundations/colour | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 390 | /foundations/type | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 390 | /foundations/size | rows 7 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll none |
| 390 | /foundations/corners | rows 7 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll none |
| 390 | /foundations/spacing | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |
| 390 | /foundations/layout | rows 4 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll none |
| 390 | /foundations/states | rows 1 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll div |
| 390 | /foundations/focus | rows 4 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll none |
| 390 | /foundations/marks | rows 3 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll none |
| 390 | /foundations/icons | rows 7 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll none |
| 390 | /foundations/elevation | rows 4 | spread 0 | offsets -28 | page x-scroll false | inner x-scroll none |
| 390 | /foundations/day-and-night | rows 0 | spread null | offsets  | page x-scroll false | inner x-scroll none |

The page never scrolls sideways at 1440, 820 or 390. The one inner scroller is the States button grid's own box at 820 and 390 (call 4).

### Check 10, Type
The line on the index: "Inter for text in 8 sizes, Geist Mono for code. Weights 400 and 500." The page shows 10 Inter rows at 8 sizes (12, 13, 16, 18, 20, 24, 32, 40) and two Geist Mono specimens; the count in the line is computed from the same list as the rows.

## Calls I made

1. Parts 1 and 3 are one commit. Both rewrite the Colour section of the same file, and splitting them would mean writing a Colour table that never existed. Other option: a Part 1 commit with a throwaway Colour table.
2. Radius: md, lg, xl, 4xl and panel read --radius as whole multiples; xs, sm, thumb, 2xl and 3xl stay typed. Other option: fractions like calc(var(--radius) * 2 / 3), which risk a fraction of a pixel.
3. Icons: main had only the three size rows, not the stroke and Button rows the brief describes as current. Both were added above the browser. Other option: keep only the size rows.
4. States: the five button grid keeps its 640 width and scrolls in its own box when narrower (820 with the sidebar, phones). On main it squeezed and the buttons overlapped. Other option: wrap the grid to fewer columns on narrow screens.
5. Contrast pairs: text roles are measured on the page; fills under their own text; the inks on their tint at the share the pieces use (red 10 percent Day, 20 Night; green and amber 10); edges against the page, labelled "not text". Other option: measure fills against the page.
6. Breakpoints are read from Tailwind's default theme (globals.css does not override any). xl and 2xl are shown and marked "No piece uses it". Other option: show only the three pieces use.
7. Layout draws App Shell at its own 1120 by 700, zoomed to half and inert, with tags placed from the piece's own slots. Other option: draw the regions by hand, which would invent the widths.
8. Copy feedback in the icon browser uses useCopied from Copy Button (the tile reads Copied). Other option: a toast.
9. Shots show the first screen at each size, because pages scroll inside the panel. Other option: stitch each panel into one long image.

## Commits

- ec2b96b fix: Batch 32 Parts 1 and 3
- 59b7582 refactor: Batch 32 Part 2
- 0a9dd80 feat: Batch 32 Part 4
- f9a4f67 feat: Batch 32 Part 5
- 97840c2 fix: Batch 32 Part 6
- 9bf6d70 fix: Batch 32 Part 1, States' button grid
- 6653f0e chore: Batch 32 changelog and marks
- and this report.

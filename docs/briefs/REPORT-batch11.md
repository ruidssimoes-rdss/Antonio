# Report: Batch 11

Branch batch-11, worktree /Volumes/Rui-Storage/Projects/Antonio-w11, 29 Nov 2026. Seven commits, one per part, on top of the brief commit. Production build on port 3230. Nothing pushed, merged or sent to a remote; the main folder and ports 3210 to 3220 untouched.

## Checks at the end
- `npm run build` clean (with the rules check and the API snapshot). `npm run lint` (ESLint and the rules check, 294 files) clean. `npx tsc --noEmit` clean.
- API snapshot: additions only (Action Bar `clearLabel`, Input Group's input `label`, the new `animated-icon.tsx`). Nothing renamed or removed.
- `npm run check:blocks -- 3230`: 44 shots match (22 at 1440, 22 new at 390).
- Every route 200 in Day and Night with no console errors: 263 routes (every Library page and preview, Foundations, Motion, block pages and previews, the overviews, /, /get-started, /llms.txt), 526 page loads, 0 problems (screenshots/batch11/routes-scan.txt).
- Reduced motion checked on Parts 5, 6 and 7 (below).
- No new dependencies.

## Recon
Where New and Updated marks came from before this batch: an `added` or `updated` date on each entry in src/app/library/pieces.tsx, src/app/blocks/blocks.tsx, src/app/motion/motion.tsx and src/app/foundations/foundations.tsx; hand-written dates on the Overview rows in the four section layouts and on the page lists in both Cmd K palettes (src/components/piece-search.tsx, src/components/landing/search-palette.tsx); all read through src/lib/changes.ts, 30 days from the date. Nothing in the recon contradicted the brief.

## Part 1. The decision sheet
Done as picked, with Rui's exceptions (E11 as 6, 2 and 4; E10's three hovers; E16 skipped; E23 through E17 to E20 and E25).

Safe yes:
- S1 inactive tabs, S2 Trace's waiting steps, S3 the Command and Combobox placeholders: the plain quiet grey, no extra fade.
- S5 `--bubble-tint` and `--bubble-tint-hover` in globals.css (same values). S6 one hover tint as a utility, `bg-tint-<token>` (5 percent toward the text colour); the five places use it. S7 `--radius-thumb: 5px` (`rounded-thumb`). S8 `text-display` (32/36, -0.02em) and `text-display-lg` (40, line height 1).
- S10 the Drawer only fades with reduced motion (it still follows a dragging finger).
- S11, S12, S13, S16 written into CLAUDE.md (the drum's one exception, Geist Mono for code, outside names in install docs only).
- S14 "the system setting" (the Motion sample, and the same words in the theme toggle and reduced motion helper comments). S15 the timings table says --ease-even (and the Day and Night and Sidebar folding rows follow E22 and E17).
- S17 one wording: src/app/blocks/habits.ts holds the token rule and the four habits; the Blocks page, a block's Copy prompt (now with the habits) and /llms.txt read it, and so does a piece's Copy prompt.
- S19 Text takes no room while empty, so Sign in's reset form lines up.
- S20 `miniatures` and `highlightCode` no longer exported; `highlightCode` had no other use, so it went with its export. The two icons stay.
- S21 the workbench and the landing read reduced motion through `prefersReducedMotion`.
- S22 Action Bar takes `clearLabel`; Settings says "Discard changes".
- S23 clickable Data Table rows show the pointer.
- S24 Input Group's input takes `label`; Sign in, Settings and the New booking takeover use it (no pixel change).
- S25 Data Table aligns whole end columns; a bordered Table insets its first column (no pixel change).
- S26 the blocks check also fails on `style` attributes, bare text elements and chart look props that do not read a token (proved with a throwaway file: 4 breaks found, then removed).
- S27 a 390 phone shot per block and App Shell, and `npm run check:merge`: lint, type check, build, start, visual check, stop.
- Left as picked: S4, S9 (its own batch), S18, S28.

Your eye:
- E1 Day status colours at lightness 0.54, cobalt at 0.56. E2 `--destructive-ink` for red text on red tints (buttons, badges, bubbles, Hold to Confirm, Error State, Stepper's error, menu delete rows). E3 full strength red in Alert and Attachment. E4 Night quiet text antonio 500 #adadac. E5 `--mark-edge` (Day antonio 650, Night antonio 700) for Checkbox, Radio and the off Switch only. E6 the chart ramp (Day 600, 700, 800, 850, 900; Night 300, 400, 500, 600, 700).
- E7 code colours from António's tokens: strings green, keywords blue, numbers amber, comments and punctuation the quiet grey, the rest the text colour (a Shiki CSS variables theme; values in globals.css).
- E8 scrims and E9 shadows from antonio 990.
- E10 one hover per surface: muted on the page (Ghost, Outline, Badge, Table, Attachment, Field and Questionnaire lose their half strength; tiles move from accent to muted), the menu hover in menus, `--sidebar-hover` in sidebars (the section sidebars and the Sidebar piece, App Shell's account). The three are in CLAUDE.md.
- E11 tiles: outer 6, padding 2, well 4, the link overlay at 6. E12 landing panel 16. E13 small text 12. E14 Questionnaire's key 12.
- E15 left as is (see Calls). E16 skipped (Part 6). E17 sidebar folds (icon branch, rail, groups, labels), Trace, Sheet: 300 on the even curve; the Drawer handle fades in 150; the icon fold and Trace now stop with reduced motion. E18 Navigation Menu 300 on the drum curve. E19 and E21 left as is (their allowlist reasons now say so). E20 Message Scroller's button 150 in on the drum curve, 100 out on the even curve. E22 the reveal on the even curve. E24 the skip link fades in where it stands (150). E25 the takeover fades out in 100; the side panel unchanged.

Contrast, re-measured (live in the browser, screenshots/batch11/contrast-live.txt; E6 and the hover figures from the tokens, contrast-e1-e6.txt):

| Item | Day | Night |
|---|---|---|
| E1 Stat Card "Up" (success) | 4.62 | 6.58 |
| E1 info, warning on the page | 4.93, 5.06 | unchanged |
| E1 Calendar today (cobalt) | 4.74 | 6.12 |
| E2 red text on its tint (button, Hold to Confirm) | 5.43 | 5.39 |
| E2 on the hover tint | 4.56 | 4.51 |
| E3 Alert description | 4.65 | 5.71 |
| E4 quiet text on a chip / on #353535 | 4.78 | 5.46 |
| E5 Checkbox and Radio edge | 3.85 | 3.57 |
| E6 chart series against the page | 3.19, 4.51, 6.32, 8.78, 11.95 | 12.73, 10.26, 7.34, 5.03, 3.57 |

Baselines refreshed: all 22 desktop shots, because the tone changes (Night quiet text, status colours, mark edges, the chart ramp) reach every block, E13 reflows the column headers in Table with filters and Empty states, and S19 moves Sign in's reset link; plus the 22 new 390 shots (S27).

## Part 2. App Shell sidebar shade
`--sidebar` is now the page background in Day (#fcfcfb) and Night (#1f1f1e): every app block's sidebar sits on the page, set apart by its border, as on the site. One token change, no block touched. The landing used `--sidebar` as its Night ground, so it now names antonio 990 directly and looks the same.

The visual check first said nothing had changed: its colour tolerance (pixelmatch's default 0.1) lets a one-step shift through. It is now 0.01, which flags exactly the five app blocks and nothing else (two clean runs). Baselines refreshed for Settings, Table with filters, Dashboard header, Empty states and App Shell (the sidebar shade). Sheet: part2-sheet.png.

## Part 3. Marks from one source
src/lib/marks.ts lists each mark: page (its path, "library/button"), `new` or `updated`, the day and the release. A mark shows while its release is the version in package.json (0.1.0) and for 30 days. The section sidebars, the Library list and grid, the Blocks grid and both Cmd K palettes read it through `ChangeTag page=...`; every date field, the Overview rows' dates and src/lib/changes.ts are gone. The rule is in CLAUDE.md, and docs/blocks.md's "Adding a block" points at marks.ts.

Marked: New for Animated Icon and the two lab pages; Updated (29 Nov) for the Library and Blocks overviews, the 40 pieces this batch changed, all five blocks, Foundations Colour and Motion's Curves and timings, Reduced motion and Day and Night. The old 27 and 28 Nov marks are cleared (Calendar and Checkbox show Updated only because this batch changed them). Checked live: 41 marks in the Library sidebar, 40 on the grid, 47 in Cmd K, 5 on Blocks; Accordion shows none.

## Part 4. Library grid
Four tiles to a row from 1024 (three from 640, two on phones). The Library's wells are 190 from 1024 (Tile's new `large`; 150 below 1024, where tiles are narrow), and a miniature may now grow to the well's height over 150, so they scale up with it. Blocks stays three to a row. Checked: Alert Dialog and Action Bar already read (the dialog alone, the bar on its rows). **Cropped: App Shell**, to the sidebar, the bar and the page (544 by 288 became 384 by 208; its right panel, empty at rest, is left out). Awake it now picks a booking. Sheet: part4-sheet.png.

## Part 5. Header at wide screens
The header spans the window. On overview pages the wordmark and the right group are pushed in to the centred content box as before; on piece, Foundations, Motion and block pages they sit at the window's edges, the section switch centred on the window. The push is one translate, so moving between the two is transform only, 300 on the even curve, and nothing else moves. Reduced motion: measured, no header transition runs after the change. The bottom border is always on, in the border token, and meets the sidebar's right border in one line (sampled: the same colour at the corner, no gap, no second line, Day and Night). The page column and sidebar are unchanged.

B (crossfade) not built: in the 1920 frames the move reads as one quick glide (the even curve covers most of the 296px in the first half), not clearly loud. Rui can still ask for it. Sheets: part5-sheet-a.png (1280, 1440, 1920, Day and Night, /library and /library/button), part5-sheet-b-move.png (5 frames, 0 to 300ms, Day and Night).

## Part 6. Lab: overlay entrances
/motion/overlay-entrances, marked New. Live, per option, a Popover, Hover Card, Tooltip and Select:
- **A** grows from its trigger: 0.96 and a fade, 150 on the even curve, out in 100, origin at the trigger. Row A also has a Dialog opening in 150 (E16) to judge in context.
- **B** is A plus 4px of travel away from the trigger.
- **C** is the fade alone (the control).

Toasts:
- **A** pours out of the bottom right corner on two critically damped springs (no overshoot, settled by about 250ms). The stack peels on the same spring.
- **B** is today's slide up.

Reduced motion: only the fade, measured (no scale, no travel); the toast entrance is a fade. No console errors. Sheets: part6-sheet-overlays-a, -b, -c (frames at 0, 40, 75, 110, 150ms, Day and Night) and part6-sheet-toasts.png (0 to 300ms).

## Part 7. Lab: Animated Icon
New piece src/components/ui/animated-icon.tsx, with its Library entry (Display, its demo, miniature and registry item), marked New. It draws the static icon's own paths and plays one gesture once, on hover or keyboard focus of its control, through Web Animations:
- Library: the leaning book stands up and leans back (400).
- Foundations: the top layer lifts 1.5px (300).
- Motion: a ripple runs along the dots (400).
- Blocks: the tiles press in turn (400).

`AnimatedCopyCheck` is the result swap: the tick draws in over 300 on the drum curve.

The Motion page /motion/animated-icons (New) shows the four tab icons at 14px in a dock like the header's and at 28px, each beside its static icon, the swap in a copy button, and the rule as a proposal (only there).

Measured:
- Each gesture's first and settled last frames are the same to the pixel, and every moving part is back to no transform.
- The path data matches icons.tsx shape for shape.
- Reduced motion starts no animation.
- No console errors.

Header, tiles and Copy Button unchanged. Sheet: part7-sheet.png.

## Calls I made
1. E10: Segmented Control keeps its one-step-darker hover: it sits on its own muted track, where the page hover would vanish. The Filter Bar chip's X uses the secondary tint (its old selected hover was the chip's own colour, so it never showed). Filled controls darkening their own fill is written into the CLAUDE.md hover line.
2. E2 reaches every red-text-on-red-tint place, not only the three named: badges, bubbles, Error State, Stepper's error, menu delete rows.
3. E5 also takes the off Switch's track to the mark edge, as picked. In Day it is now a clearly darker grey; worth a look on part1-sheet-b.
4. E15 left as is: the Sidebar's large button has an 8px gap and folds to 28px, where the account row has 10px and a 32px avatar, so the block shots would move.
5. S20: `highlightCode` removed with its export (nothing used it).
6. S26: Dashboard header's `radius={4}` is allowlisted (the chart takes a number; 4 is the radius-sm step). The allowlist also lost the 16 entries this batch fixed.
7. Part 2: the Sidebar piece's inset variant now sits on the same colour as its inset page, so that variant's card reads by its edge only.
8. Part 3: package.json stays at 0.1.0. A release bump is Rui's call; marks follow whatever version it says.
9. Part 4: the 190 well applies from 1024 only. Below that, tiles are 170 to 300 wide and 150 already fits.
10. Part 5: the wordmark sits 24px from the edge, 2px off the sidebar rows' text at 22px, so both ends of the header keep the same margin.
11. Part 6: Popover and Select build the Genie into the piece, so the lab builds its overlays on the same Base UI parts with the pieces' paper classes instead of changing the pieces. Its Select opens below its trigger (not over it), so B's travel shows.
12. Part 7: the lab's copy button is built as Copy Button builds its own, since Copy Button stays unchanged. The Library entry points at the Motion page instead of repeating the proposed rule.
13. The visual check's colour tolerance went from 0.1 to 0.01 (Part 2).

## Found, not fixed
- Turbopack's build cache once served a stale globals.css after a one-token change (Part 2 built with the old `--sidebar`). From then on `.next` was cleared before each build; worth doing in `check:merge` too if it recurs.
- An unknown `/library/<slug>` answers 200 instead of 404 (/motion/<unknown> answers 404). It predates this batch.

## Screenshots (screenshots/batch11, on disk; the folder is gitignored, as in earlier batches)
part1-sheet-a.png, part1-sheet-b.png, part2-sheet.png, part4-sheet.png, part5-sheet-a.png, part5-sheet-b-move.png, part6-sheet-overlays-a.png, part6-sheet-overlays-b.png, part6-sheet-overlays-c.png, part6-sheet-toasts.png, part7-sheet.png. The single shots and the scripts that made them sit beside them.

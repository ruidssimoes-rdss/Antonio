# Report: Batch 21, Round 1 fixes

Branch batch-21, worktree /Volumes/Rui-Storage/Projects/Antonio-w21, 29 to 30 Nov 2026. One commit per part (Part 4 changed nothing), then a last commit with the Library entries, marks, registry index, API snapshot, changelog and this report. A production server of this branch is running on port 3320. Nothing pushed, merged or sent to a remote; the main folder, other worktrees and ports 3210 to 3310 untouched. No new dependencies.

## Checks at the end
- `npm run check:merge -- 3320` on a cleared `.next`: lint and rules (306 files) clean, build clean, type check clean, blocks visual check: 88 shots match their baselines, "all clean", exit code 0, and no server left on the port afterwards.
- API snapshot: additions only. TooltipContent `anchor`; `useSidebarRailAnchor`; PopupTrigger `look`, `PopupGroup`, `PopupGroupLabel`; Text `size` and `trim`; `useChartAnimation`. The one removal, App Shell's "tabs" value, is a value inside a prop's type, not a prop, so the snapshot does not see it; it is noted here and in the changelog, as the brief allows.
- Route scan, Day and Night at 1440: 282 routes, all 200, no console errors; 9 unknown addresses (below) answer 404, and the 8 page ones show the not found page. 582 page loads, 0 problems (screenshots/batch21/routes-scan.txt).
- Blocks visual check before refreshing: only the listed shots changed (below).

## Part 1. Toasts slide back out
Timed out or closed, a toast now slides back out to the right, off the window's edge, and fades over the last part of the travel.
- Pair used: 300 on the even curve (`--duration-move`, `--ease-even`). The Curves page says the even curve is for things leaving and 300 for anything that travels, and the sidebar's give back uses the same pair. The fade is 150 (`--duration-quick`), starting 150 in.
- Travel: the toast's own width plus 32, so its left edge ends 16 past the window (the toast sits 16 from the edge).
- Swiped toasts keep their own exit (they travel the way they were swiped); the stack closes the gap as before. Reduced motion: a fade only, 150.
- Found on the way: while a toast leaves, the toast library removes its height variable, so the stack's transform resolves to "none". The exit therefore runs on the separate `translate` property, which does not depend on it.

Measured, 1440 (left edge of the toast, opacity):

| ms | Day | Night | Reduced motion |
|---|---|---|---|
| 0 | 1040, 1.00 | 1040, 1.00 | 1040, 1.00 |
| 50 | 1075, 1.00 | 1075, 1.00 | 1040, 0.54 |
| 100 | 1230, 1.00 | 1230, 1.00 | 1040, 0.08 |
| 150 | 1363, 1.00 | 1363, 1.00 | 1040, 0 |
| 200 | 1423, 0.54 | 1423, 0.54 | 1040, 0 |
| 300 (end) | 1456, 0 | 1456, 0 | 1040, 0 |

A right swipe: the toast keeps going right (left edge 1462 at 80ms) and is gone by 700ms. Frames: screenshots/batch21/toast/ (light, dark and light-reduced at 0, 50, 100, 150, 200 and 300).

Docs: the Toast Library entry (a use line), /motion/overlay-entrances (the toast rule's line, its summary and its code note). The Curves and timings page has no toast row, so nothing to change there.

## Part 2. Folded rail tooltips sit on the icon
In the Sidebar piece: each menu item gives its tooltip an anchor that is the visible square round the icon, read from the row's fill layer (28 for a row, 40 for a large row). Open, or outside a rail, that layer is the row itself, and the tooltips stay hidden when open, as before. `SidebarMenuButton`'s own tooltip uses it; App Shell's nav rows (Nav items in a Tooltip) use the same anchor through `useSidebarRailAnchor`. Tooltip gained `anchor` (added) to pass it on.

Measured at 1440, folded, Day and Night, every row with a tooltip (nav rows and the account) in App Shell, Settings, Table with filters, Dashboard header, Empty states and the "Folds to icons" sidebar on /library/sidebar: 80 rows. Tooltip left minus square right: 9.00 on every row (the site's tooltip gap is 9). Vertical centres: 0.00 apart on every row. Before, "Overview" opened about 400px right of its icon. Shots: screenshots/batch21/rail/.

## Part 3. Phone default is C
- `phoneLayout`'s `layout` is optional and defaults to the switcher below 768, so App Shell and all four App Shell blocks use it on a phone. "drawer" (A) stays.
- B, tabs, is removed: the tab bar and its More sheet, the "tabs" value, its lab frame and its docs. Also gone, as orphans of the change: the right panel's Sheet for phones without a layout (every phone now has one) and two unused imports.
- The switcher's title is a button: Popup's trigger takes `look="button"` (added): the ghost Button's hover and open fill, the page's name in the text colour, then a chevron (ChevronDownIcon, already vendored from iconmcp). 44 tall.
- Groups: a nav item may name its `group` (added). The sidebar shows the group titles over their rows; the switcher shows them as Popup group labels (`PopupGroup`, `PopupGroupLabel`, added), in the same order. With no groups (every App Shell today) the nav's markup is as before. No App Shell on the site has groups, so this path has no live example to check in the browser; it type checks and builds.
- Account: the 44 avatar button at the end of the bar. Safe areas as in Batch 15.
- The Phone section shows C (first, "the default") and A, Day and Night, and its line says C is the default.

Checked at 390, Day and Night, reduced motion on and off, on App Shell, its four blocks and both lab frames (28 runs): layout switcher everywhere except the drawer frame; no control in the bar under 44 (title 44 tall with its chevron); nothing off screen; the switcher opens (5 or 6 rows, each 44 or more, on screen) and the account menu opens; no console errors. Shots: screenshots/batch21/phone/ and phone-section.png.

Baselines refreshed (390 only, all states): app-shell-day-390, app-shell-night-390, settings-day-390, settings-night-390, table-with-filters-day-390, table-with-filters-night-390, dashboard-header-day-390, dashboard-header-night-390, empty-states-first-run-day-390, empty-states-first-run-night-390, empty-states-no-results-day-390, empty-states-no-results-night-390, empty-states-error-day-390, empty-states-error-night-390, empty-states-list-day-390, empty-states-list-night-390. No 1440 shot of these blocks changed.

## Part 4. Placeholder icons
iconmcp searched again: "ring with center dot inside dashed outer ring" and "dashed circle around radio dot" find only radio-button and arrow-orbit-dot; "square inside capture corner brackets" and "copied captured square focus frame" find nothing. Neither icon exists yet, so MotionRingIcon and CopyCapturedIcon keep their `// ICONMCP:` placeholders (the queries are logged there as requests).

## Part 5. Loose ends
1. Unknown slugs answer 404. Cause: with Cache Components and partial prefetching on, a slug page streams its shell before it knows the slug is unknown, so `notFound()` came too late to change the 200; `dynamicParams` is not allowed in this mode. Fix: `src/proxy.ts` checks the slug against `src/routes.json` (every piece, block, foundation and Motion slug, written by scripts/routes.mjs before every build) and sends unknown ones to the not found page with a 404. Checked: /library/nope, /library/nope/preview, /library/button/phone (only App Shell has phone frames), /blocks/nope, /blocks/nope/preview, /foundations/nope, /motion/nope: 404 with the not found page; /library/nope.md and /nope: 404 as before; every real page 200; /foundations/motion still redirects.
2. `npm run check:merge` builds before the type check (so it works on a cleared `.next`), stops the site it started including its child process, and exits 0 after "all clean" (non zero on any failure, as before). It also waits up to 5 minutes for the site to answer, since Batch 17's run failed at 30s on a busy machine.

## Part 6. Batch 16 answers
1. Toolbar demo at 390: one line in its row that scrolls sideways (429 of content in 258), no wrap, so no separator at a line end.
2. Combobox with no width set: 320 (w-80, the width of the Select demo's triggers), never wider than its row. Measured 320 at 1440 and 260 (its row) at 390 in Chromium, WebKit and Firefox. Note: Select's trigger itself has no set width (it fits its content), so I took the width the Select demo gives it.
3. Charts: `useChartAnimation(data)` in chart.tsx (added) gives a bar or line's `isAnimationActive`: off on the first draw, on when its data changes, never with reduced motion. The Chart demo and its Library entry use it. Measured on /library/chart from the first frame: two shapes in 120 frames (the first size and the measured size, no in-between frames), with and without reduced motion. Dashboard header and Stat Card already had animation off and are unchanged (Dashboard header's chart therefore still does not animate when its range changes; say if you want it to).
4. Message Scroller 22px short at 390: a bug. The thread scrolled to its end (height 777), then the ticks' 8px of room arrived, the text rewrapped and the thread grew to 799, and the scroller only keeps following the end in auto scroll mode. Fixed in the piece: when the thread's width changes (that room, or a window resize) while it sits at the end of the thread as it was before the change, it stays at the end. Measured 0px short at 390 and 1440 in Chromium, WebKit (both on the Mac) and Firefox (Playwright's Linux image under colima, as in Batch 16).

## Part 7. Batch 17 answers
1. Feature grid, Pictures: no change.
2. Pricing: prices at the display step, 32. Blocks may not carry type classes, so Text's figure look takes `size="display"` (added); Stat Card stays at 24. Found on the way: the class merger reads `text-display` as a colour and drops it beside the text colour, so the figure spells the display step out from its tokens (size, line height, tracking). All three prices line up: top 296 at 1440, Monthly and Yearly; at 390 they stack, one per card.
3. Footer: the column names now start at their capitals' top (Text's new `trim`, added), so their top and the Brand Mark's top share one line at 1440: 64 and 64, 0px apart, Day and Night. (By the boxes they already shared a top before; the capitals sat 3px lower. The first faint antialiased pixel row of the capitals is now at 63.)
4. Steps: no change from Part 7 (Part 8 changes the mark).

Baselines refreshed: pricing-monthly and pricing-yearly, Day and Night, 1440 and 390 (8); footer Day and Night, 1440 and 390 (4).

## Part 8. Merged build review
1. Stepper, plain look: no circles. Slider draws its steps as ruler ticks (tickClass in slider.tsx): 1px wide rectangles with square ends, the major tick 7 tall in muted text. Each plain mark is that major tick, centred in the mark's 24 box so nothing else moves: upright beside a line that runs across, lying down beside one that runs down (responsive follows its orientation). With the circle gone the number moved before the title, in muted tabular figures. Default look unchanged. Baselines refreshed: steps Day and Night, 1440 and 390 (4). Shots: screenshots/batch21/checks/steps-*.png. Worth your eye: lying down beside the vertical line, at 390, the tick reads a little like a dash before the number.
2. Scroll Progress demo: its two lists are 384 wide (most demos sit at 384: Scroll Area's, Tabs', Textarea's), never wider than the window; they were 192. 384 at 1440, 260 at 390.
3. Search: both palettes (the header's and the landing's, which had no blocks at all) now read one index: every piece, block, Foundations page and Motion page, each in its own group. "pricing" finds the Pricing block, "colour" the Colour foundation, "genie" and "reduced" the Motion pages, from both. The empty state was cut off by the list's highlight, left behind on a row the search had filtered away and painted over the text; the highlight now leaves when its row leaves (in the fluid hover, so every list that follows a row gets it). "Nothing matches that." shows in full and centred, Day and Night, 1440 and 390, in both palettes.

## Marks
Updated (30 Nov, release 0.1.0): Toast, Sidebar, App Shell, Settings, Table with filters, Dashboard header, Empty states, Pricing, Footer, Steps, Stepper, Scroll Progress and the Overlay entrances Motion page. Earlier entries for those pages cleared. Pricing, Footer and Steps keep their Batch 17 New, which wins over Updated until it ends.

Not marked, though their Library entry or behaviour changed a little: Popup, Text, Tooltip (added props, and a use line on Popup and Text), Combobox (its default width), Chart (no draw in), Message Scroller (the end gap), Toolbar (its demo) and Command (the empty state). The brief's list did not include them; say if you want them marked.

## Calls I made
1. Toast exit pair: 300 on the even curve, fading over the last 150.
2. The proxy and a generated slug list for the 404s, since the pages cannot change their status in this rendering mode.
3. Popup's trigger got a `look` prop rather than App Shell styling its own trigger, so the switcher stays built from the piece.
4. Group titles in App Shell come from a `group` on each nav item: a run of items with the same group is one group.
5. Combobox's default is the Select demo's 320.
6. Plain Stepper: the Slider's ruler tick as the mark, with the number moved before the title so the steps stay numbered.
7. Footer: trim on the column names (the words move to the mark), not the mark moved to the words.
8. Commits: App Shell's part of Part 2 (its nav rows' anchor) went in with Part 3, as both touch the same lines; the Library entries, marks and registry index went in the last commit.

## Screenshots and scripts
screenshots/batch21 in this worktree (gitignored): toast/, rail/, phone/, checks/, cmdk-empty-*.png, phone-section.png, routes-scan.txt and the scripts that made them (toast.mjs, rail.mjs, phone.mjs, blocks7.mjs, footer-ink.mjs, chart-swipe.mjs, cmdk.mjs, ms.mjs, scan.mjs). Diff images of the refreshed baselines are in tests/blocks/diff until the next check.

## Server
`nohup npx next start -p 3320` is running from this branch's build: http://localhost:3320/ answers 200. Log: /tmp/w21-server.log.

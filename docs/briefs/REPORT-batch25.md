PASSED

# Batch 25 report: Rui's answers on Batches 20 to 23, and three block bugs

Branch batch-25 (off batch-20), worktree /Volumes/Rui-Storage/Projects/Antonio-w25, 30 Nov 2026. A production server of this branch is running on port 3350 (log /tmp/w25-server.log). One merge (batch-23, approved by Rui on 30 Nov), nothing pushed, no remotes, no new dependencies, no new icons. Stepper, Range Slider, S21 to S30 and Feature grid untouched.

## Checks
- `npm run check:merge -- 3350` on a cleared `.next`: lint and rules (307 files) clean, build clean, type check clean, blocks visual check 88 shots match, "all clean", exit 0.
- Route scan, Day and Night at 1440: 282 routes and 9 unknown addresses, 582 page loads, 0 problems (every route 200 with no console errors, the unknown ones 404 with the not found page). List: screenshots/batch25/routes-scan.txt.
- Blocks visual check before refreshing: only Table with filters (Part 6.1 and 6.2) and Site nav (Part 6.3) moved. The merge moved no shot (Batch 23's refreshed baselines came in with it). Part 3.3 is a Library demo, not a block, so it has no baseline.
- API snapshot: additions only (Copy Button's `useCopied`; Card's `size` takes "compact", a value inside an existing prop).

## Checklist for Rui
Day and Night are the moon or sun button top right of each page.

1. Part 0, Card from Batch 23: http://localhost:3350/library/card shows With action and footer, A Default, B Plain, C Icon, D Media and E Plain with media, exactly as on the Batch 23 server.
2. Part 2, landing: http://localhost:3350/ shows the lines running under "António UI" (no faded box); the wordmark sits on a low card, 52 tall, its bottom level with the left card's bottom. Narrow the window below 768: it sits above the big card on the right.
3. Part 3.1, marks: http://localhost:3350/library shows the Updated dot on Popup, Text, Tooltip, Combobox, Chart, Message Scroller, Toolbar and Command (and on the pieces listed under Marks below).
4. Part 3.2: http://localhost:3350/blocks/dashboard-header, the chart is still as the page loads.
5. Part 3.3: http://localhost:3350/library/message-scroller, the thread runs to the card's left and right edges; the bubbles start on the title's left edge.
6. Part 3.4: http://localhost:3350/library/card, title to description is tight (4) and the ellipsis sits on the title's line, as built.
7. S1: no change.
8. S2: http://localhost:3350/library/tabs, the selected tab's pill shadow is a hair warmer (antonio 990, not black). Same on Sheet, Toast, the chart tooltip and Navigation Menu's arrow.
9. S3: http://localhost:3350/library/navigation-menu, hover a trigger to open it: the trigger sits on full muted.
10. S4: http://localhost:3350/library/button in Night, hover Outline: muted (#2b2b2b).
11. S5: CLAUDE.md's hover rule now says Primary is the one fill that fades toward the page, and why.
12. S6: no page shows a linked badge; measured: a Secondary badge used as a link hovers to the Secondary button's hover colour, Day and Night.
13. S7: http://localhost:3350/foundations/states in Night: the Hover and Pressed columns show each button's real hover (Ghost on full muted), read from the piece.
14. S8: no page; the cobalt comment in globals.css gives oklch(0.56 0.219 263).
15. S9: http://localhost:3350/foundations/corners, the theme's code now lists `--radius-xs: 2px` (the step list on the page is unchanged, as the sheet said).
16. S10: http://localhost:3350/library/dialog, open and close New instructor: same 150 in and 100 out, now arriving on the drum curve and leaving on the even curve. Same for Alert Dialog, Command and Lightbox.
17. S11: http://localhost:3350/library, drag the window wider or narrower: the wordmark and search jump to their place, no slide. Click a piece: they still slide out to the edges.
18. S12: CLAUDE.md's exception is now "the landing field, and the drum on its Motion page".
19. S13: http://localhost:3350/blocks/pricing/preview?state=yearly opens on 58, 150 and 217, still. On http://localhost:3350/blocks/pricing, switching Monthly and Yearly still rolls.
20. S14: http://localhost:3350/library/skeleton with reduced motion on: the pulse slows to 3 seconds; off, as before (2).
21. S15: http://localhost:3350/blocks/sign-in, the stage fades in 150 on the drum curve; http://localhost:3350/blocks, the miniatures too. Changing the stage's width still glides in 300.
22. S16: "Copied" lasts 1.5 seconds on Copy Button, Code Block (http://localhost:3350/library/code-block), the code panel's Copy code and Copy prompt, and a block page's Copy and Copy prompt (measured 1503 to 1506 ms on each).
23. S17: http://localhost:3350/foundations/type shows nine rows: 13 and 12 (400 and 500), 16 titles, 20 page titles, 24 figures, 32 large figures, 40 the Foundations "Aa". "For the landing headline only" is gone.
24. S18: http://localhost:3350/get-started step 1 and http://localhost:3350/llms.txt say "In the app's folder".
25. S19: http://localhost:3350/llms.txt, Blocks: the add command is in a code block.
26. S20: no page; the .md pages' comment names Blocks.
27. E1: http://localhost:3350/library/code-block in Day, the removed lines' red is lighter (5 percent).
28. E2: http://localhost:3350/library/toggle and http://localhost:3350/library/toggle-group, an off toggle's label is grey, an on one the text colour plus the fill. Also the width toggles in every stage bar (phone, tablet, full).
29. E3: http://localhost:3350/library/popover and http://localhost:3350/library/hover-card, open one: 12 corners, the paper edge, the warm shadow, like http://localhost:3350/library/menu. Same on Navigation Menu, the pickers and Filter Bar.
30. E4: http://localhost:3350/library/date-picker, hover the field: nothing changes, as Select.
31. E5: http://localhost:3350/library/input-group, the small buttons inside have 2px corners, the Kbd 4px.
32. E6: http://localhost:3350/library/toast, show one: 12 corners.
33. E7: http://localhost:3350/library/accordion, opening and closing takes 300 on the even curve, like http://localhost:3350/library/trace.
34. E8: CLAUDE.md's type line names the landing clock, the /credits licence texts and the Description List demo's booking reference as Geist Mono's only uses outside code. Nothing on screen changed.
35. E9: http://localhost:3350/library/lightbox caption at 20; http://localhost:3350/library/rolling-counter big number at 32.
36. E10: http://localhost:3350/get-started step 1 ends "the motion variables and the typefaces."
37. Part 6.1: http://localhost:3350/blocks/table-with-filters at 1440, the table no longer scrolls sideways.
38. Part 6.2: same page, no "0 of 12 rows selected" under the table. http://localhost:3350/library/data-table (with checkboxes) still shows its count.
39. Part 6.3: http://localhost:3350/blocks/site-nav, the four links sit on the page's centre.

## Part 0. Merge notes
`git merge batch-23` (commit a5972ce, on its own). Batch 23 was made off batch-21, so it brought one commit. Conflicts and how each went:
- src/app/library/demos/card.tsx: Batch 23's side taken whole. Batch 18's only change there was `w-[400px]` to `w-100`, and 23 already writes `w-100`.
- src/app/library/[slug]/preview/page.tsx: Batch 23's `rowStack` kept, Batch 18's `max-w-163` token kept in place of 23's `max-w-[652px]`.
- src/lib/marks.ts and CHANGELOG.md: both sides kept (22's landing New and 23's Card Updated; 23's line under 18's and 22's).
- card.tsx, row.tsx, workbench.tsx, pieces.tsx, the registry and the baselines merged without conflict. Batch 18 never touched card.tsx, so 23's layout stands as built; the rules check found no raw size left (307 files clean).
- Compare at 1440 Day against the batch-23 server on :3340: /library/card (piece page and preview), Stat Card, Carousel, Message Scroller, Feature grid (icons and pictures), Pricing (monthly and yearly) and Dashboard header previews: 0 pixels differ on all ten. No token differs from 23's raw values. Shots and diffs: screenshots/batch25/merge.

## Measurements
- Landing (Part 2), Day and Night, reduced motion on and off, 16 runs: wordmark card 52 tall every time (12 above and below, 20 at the sides). Bottom minus left card bottom: 0 at 1440, 1024 and 768. At 390: 16 in from the right, 16 above the big card. No console errors. File: screenshots/batch25/landing/measure.txt.
- Message Scroller (Part 3.3): the scroller runs the card's full width (card 394 to 842 at 1440, content 394 to 842), 20 above the card's bottom; 0px short at the end at 1440 and 390 once settled.
- Dashboard header (Part 3.2): one chart drawing over the first 1.5 seconds from load.
- Data Table (Part 6.1): Table with filters 1120 in 1120 at 1440 and 704 in 704 at 1024, 0 sideways scroll (before 1124 and 706). No cell cut with an ellipsis. At 390 the table still scrolls sideways (668 in 342) as before: its columns need the room.
- Site nav (Part 6.3): links' middle minus page middle: 0 at 1440, 0 at 1024.
- E1: on a removed line in Day, numbers 4.61 and keywords 4.51 (before 4.19 and 4.10, measured on :3340).
- E5: buttons in an Input Group 2px, Kbd 4px. E7: 0.3s, cubic-bezier(0.4, 0, 0.2, 1). E9: counter 32px.
- S10: Dialog opens 0.15s on cubic-bezier(0.2, 0.7, 0.2, 1) and closes 0.1s on cubic-bezier(0.4, 0, 0.2, 1), content and scrim.
- S11: resizing 1440 to 1700 moved the wordmark from 80 to 210 within 50ms, no slide; going to a piece page it was at 78 after 100ms and 24 after 600ms (it slides).
- S14: Skeleton 3s with reduced motion, 2s without.

## Refreshed baselines
Part 6 commit: table-with-filters-day, -night, -day-390, -night-390 (the count gone, columns 1 to 4px narrower); site-nav-day, -night (links recentred; 390 unchanged). Nothing else.

## Marks
Updated (30 Nov): Part 3.1's eight, plus Card, Tabs, Popover, Hover Card, Navigation Menu, Sheet, Toast, Button, Badge, Dialog, Alert Dialog, Lightbox, Skeleton, Code Block, Toggle, Toggle Group, Date Picker, Time Picker, Input Group, Accordion, Rolling Counter, Data Table, Filter Bar, Confirm Popover, Foundations States, Corners and Type, Motion's Overlay entrances, the Blocks overview, Table with filters. Their earlier Updated entries cleared (two lists emptied by that were removed with their helpers). Pricing, Site nav and the landing keep their New.

## Calls I made (say if you want them the other way)
1. Card: no size gave 12 by 20, so Card takes `size="compact"` (added; default and sm unchanged). The landing uses it with no padding overrides.
2. Message Scroller: "as before Batch 23" means the thread reaches the card's sides; the bottom keeps the card's 20, as the old card kept its 16 there. The bubbles start 20 in, on the title's left edge (they were 16 in before 23).
3. S2: the shadows that E3 moved onto paper (Popover, Hover Card, Navigation Menu's panel) take the paper shadow; S2's 990 went on Tabs, Sheet, Toast, the chart tooltip and Navigation Menu's arrow. Tooltip, Sidebar and the Library miniatures still use stock black shadows; they were not on the sheet.
4. S7: the States page reads the hover from the button itself: the theme's `hover:` variant also matches `[data-hover]`, and the sample buttons carry it. I checked the built CSS: every hover rule stays in the same place in the cascade; the only addition is the `[data-hover]` selector.
5. S9: the Corners page's step list stays three (the sheet said nothing changes); its code sample, read from the theme, now shows the 2 line.
6. S13: a block preview now mounts the block once it has read its address (still before paint), so every block opens on its asked state.
7. S16: the one helper is Copy Button's `useCopied`, now exported; Code Block imports it, so the registry gives Code Block Copy Button as a dependency.
8. S17: weights shown as built: 500 for 16, 20, 24, 32 and 40 (the old row said 32 at 400; Pricing uses 500).
9. E1: 5 percent in Day only; Night keeps 10 (the failure was Day only).
10. E2: the stage bars' phone, tablet and full toggles are Toggle Group, so their off icons are now grey too.
11. E3: Navigation Menu's panel pads 6 (was 4) so its 6 cornered rows sit concentric in the 12 corner, as menus do.
12. E7: Accordion with reduced motion opens at once, as Trace does.
13. Part 6.1: a table that fits keeps its laid out widths to the fraction; one that overflows still rounds each up.
14. Part 6.3: three columns with `flex-1` on the brand and action groups (a bracketed grid track is not a layout class the blocks check allows). No other block changed.

## Worth your eye
- /foundations/type's line still reads "One typeface, two sizes, two weights. Nothing else in app UI.", above nine rows. Copy is yours; say if it should change.
- The Library miniature of Rolling Counter still shows 30 (E9 named the demo only).

## Commits
a5972ce merge batch-23; Part 2; Part 3; Part 4; Part 5; Part 6 (with baselines); marks; this report.

## Shots
screenshots/batch25 (also copied to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch25): landing/ (390, 768, 1024, 1440, Day and Night, and measure.txt), items/ (Type, States, Toggle, Message Scroller, Code Block, Input Group, Site nav, Table with filters, Pricing yearly, an open Popover, Day and Night), merge/ (the ten compares against :3340), routes-scan.txt, and the scripts that made them.

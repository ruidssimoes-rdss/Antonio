# Report: Batch 13

Branch batch-13 (off batch-11), worktree /Volumes/Rui-Storage/Projects/Antonio-w13, 29 Nov 2026. One commit per item on top of the brief commit, then the H numbers, the marks and this report. Production build on port 3240. Nothing pushed, merged or sent to a remote; the main folder, other worktrees and ports 3210 to 3230 untouched. No new dependencies.

## Checks at the end
- `npm run check:merge -- 3240`: lint (ESLint and the rules check, 295 files) clean, type check clean, build clean (registry and API snapshot), blocks visual check 44 shots match.
- API snapshot: one addition, Search Input's `grow`. Nothing renamed or removed. The Card piece's API is unchanged.
- Every route 200 in Day and Night with no console errors: 264 routes, 528 page loads, 0 problems (screenshots/batch13/routes-scan.txt).
- Each fix checked at the widths its item names (below).

## Recon
Read CLAUDE.md, CHANGELOG.md, REPORT-batch11.md, the review sheet (REVIEW-batch12.md on batch-12) with its pictures, and the files each item names. Nothing contradicted the brief. "Before" pictures were shot on this branch before any change, so they include Batch 11's work.

## Part 1. Fix first

**128 Table with filters.** Fixed in App Shell and Filter Bar; the block is untouched. App Shell's right panel pushes the page only while the page keeps 768px or more beside it; narrower, the panel sits over the right of the page with no dimming (border, the paper shadow, its stored width up to 60 percent). Filter Bar gets `min-w-fit`: beside other controls it keeps its chips on one line and drops below whole when there is no room, instead of folding into a column. Measured with the panel open: the filter bar is one row (28px) and the table has its full width at 1280, 1440 and 1920; before, at 1440 the bar was 88px tall and the table had 415px for 778px of columns.

**126 Sign in and 130 Empty states.** Fixed in src/app/blocks/stage.tsx. The stage bar is a size container: from 512px of its own width the states sit in the Segmented Control as before; below that, in a Select (same labels, same state). At 390 the bar has about 100px left for the states, too little for three labels side by side, so the Select it is. Checked both blocks with states (the only two) at 390 and 1440, Day and Night, and picking Reset from the Select at 390 switches the block.

**115 Slide to Confirm.** The label now fades out behind the thumb through a mask that follows it (clear to the thumb's far edge, then 16px of fade); the old fade by progress is gone, so the words ahead of the thumb stay whole. Disabled, the thumb drops its shadow and, in Night, its light fill (it takes the background, the chevron goes quiet), so in Day and Night it reads less active than an enabled thumb, still at the 50 percent the other disabled controls use. Frame strip on the sheet.

## Part 2. The rest of the notes

**116 Hold to Confirm.** Both labels share one grid cell, the hidden one invisible, so the button keeps the wider label's width from rest through hold to done; the done label sits centred. Frame strip on the sheet.

**119 Toolbar dock magnify.** The grown button now scales to 1.2 from its centre with no lift (was 1.25 from the bottom plus 4px up); neighbours about 1.08 and 1.03. Measured on every button: grown buttons stay at least 1.2px inside the dock's edge (its border is 1px). The tooltip offset follows (14). Frame strip on the sheet.

**120 Search expands.** New optional prop `grow`: "start" (default, today's behaviour: the square sits at the end of its line and grows toward the start) or "end" (sits at the start, grows toward the end). The demo uses "end", so on the page the square sits at the left and grows rightward.

**122 Reduced motion page.** The stage grows to its content instead of fitting the window (never under the usual height), so all thirteen rows show at 1440 without scrolling inside it; the page scrolls instead. Checked with the code panel open too (the box follows the stage, the code panel does not stretch it). Chosen over two columns: the stage's content is 640 wide, and two columns of thirteen wrapping rows would still not fit the window-high stage. Only this page: a `tall` flag on its Motion entry, passed through PieceView to the Workbench (site code, not a piece).

**129 Dashboard header.** Layout classes only: the four stat cards sit in one row from 1024 (was 1280) and the chart is 192 tall (was 256). At 1440 the chart card ends 34px above the stage's bottom edge (the page's own padding is 32). Side effect: in four columns at 1440, "since last week" and "students a lesson" wrap to two lines in two cards.

**132 Brand layer.** Section 3 of Get started ends with "With this brand.css": a Day and a Night sample, each with a Button ("Book lesson"), a Badge ("New") and an outline Button showing the focus outline ("Focused"), in the Maré teal (#0f766e Day, #5fb8ac Night, the values in the starter brand.css). Scoped by a `.brand-sample` class in globals.css; the registry build leaves it out of the shipped theme, and the site's own accent does not change. The sample is inert (a picture, not controls).

**133 App Shell at 390.** In the Page Header piece: the title row stacks below 384px of the header's own width (title and subtitle above, the actions under them), so every page gets it. The 448px fold of secondary actions into More is unchanged. In the App Shell demo, booking names wrap instead of truncating; the day and time stay whole.

**124 and 127.** Covered by Batch 11: 124's closing rule is one shared wording (tokensRule in src/app/blocks/habits.ts, used by the piece prompts, the block prompts and /llms.txt); 127's sidebar is on the page colour in Night (Part 2) and the save bar reads "Discard changes" (S22).

## Part 3. The H numbers
Written as Rui listed them: H2 Popup, H5 Prompt Box, H6 Context Meter, H7 Rolling Counter, H8 Slide to Confirm and Hold to Confirm (one item, two pieces), H9 Image Compare, H23 /llms.txt and the .md page per piece. Added to the Batch 04 Part 1 and Part 2 lines and the Batch 07 Part 3 line in CHANGELOG.md, with H11, H12 and H13 beside Batch 04's extensions line; a short "H numbers" note at the top of REPORT-batch04.md and REPORT-batch07.md plus the number on each piece's heading in REPORT-batch04; and the numbers on the items in BRIEF-batch-04.md and Part 3 of BRIEF-batch-07.md. The other docs that name H items (Batch 03 and 11 briefs, the Batch 03 CHANGELOG lines) already had the right numbers. Nothing else rewritten.

## Part 4. Card lab
A "Lab" section at the foot of /library/card, under the workbench and before Previous and Next. Two panels, Day and Night, each with A to E, Maré content ("Ericeira, Saturday", "12 lessons booked, 3 on weather hold."):
- A Default look: today's card, header bar with its action, content, footer.
- B Plain look: border and content only.
- C Icon slot: the default card with a Brand Mark sized square, tinted (the Primary-tinted bubble fill), the waves icon from the vendored iconmcp set.
- D Media slot: Ericeira at dawn, drawn from the theme's tokens like Image Compare's demo, on the card's top edge.
- E Plain plus media: B and D together.
Built in src/app/library/card-lab.tsx from the Card's own parts and tokens. Nothing else on the site changes; the Card piece and its API do not change.

## Baselines refreshed
- App Shell (all four): the Page Header stacking. Its preview's main column is 330px wide at 1440 (the right panel's room is taken by the demo frame), so its header stacks at 1440 as well as at 390.
- Empty states and Table with filters at 390 (all states): the Page Header stacking.
- Dashboard header (all four): Part 2's 129 (cards in one row, shorter chart), and the header stacking at 390.
- Sign in and Settings unchanged. Each refresh is in the commit that made the change (133, then 129).

## Marks
Updated (29 Nov, release 0.1.0) for App Shell, Card, Filter Bar, Hold to Confirm, Page Header, Search Input, Slide to Confirm, Toolbar, Sign in, Table with filters, Dashboard header, Empty states and the Reduced motion page; Batch 11's entries for the same pages are cleared. Get started has no mark slot, so 132 carries none.

## Calls I made
1. 128: the push or over line is 768px of page left beside the panel. At 1280, 1440 and 1920 the stage is never wide enough to push (that needs 1128px of page area), so the panel sits over the list at all three; it still pushes in a wide App Shell. The panel over the list keeps its stored width but has no drag handle; resizing stays with the pushing panel.
2. 126 and 130: the switch from Segmented Control to Select is at 512px of the stage bar's own width, not the window's.
3. 119: the lift had to go: any lift puts a 28px button's top edge outside a 36px dock. Growing from the centre allows 1.2 while staying inside; from the bottom only 1.1 would fit.
4. 120: the prop is named `grow`. Its default now also gives the closed field `margin-inline-start: auto`, so it sits at the end on its own; only the demo used `expandable`, and it looks as before.
5. 122: taller stage, not two columns (see above).
6. 133: "below sm" read as the header's own width (384px, the container sm step), since the Page Header answers its own width everywhere else. Blocks at 390 (header 342 wide) now stack too.
7. Card lab D and E: "corners stepped in so they stay concentric" read as the image inset 6px with a 6px corner inside the card's 12px. C's tint is the Primary-tinted bubble fill, so a brand would colour it.
8. Marks went in one commit after the items, rather than inside each item's commit.

## Notes
- `npm run check:merge` runs the type check before the build, so on a checkout without .next it fails on Next's generated PageProps types. Build once first (or move the type check after the build); nothing to do with this batch's code.
- 129 at a 1280 by 800 window still runs past the stage (the stage is only 498 tall there). Not asked; making the block fit that would need a smaller chart still or a taller stage.

## Screenshots (screenshots/batch13, on disk, outside the repo)
`00-all.png`, then one sheet per item, before and after side by side in Day and Night: `128-table-with-filters.png` (1280, 1440, 1920, panel open), `126-sign-in.png` and `130-empty-states.png` (390 and 1440, and the open Select), `115-slide-to-confirm.png` (frame strips, disabled rows), `116-hold-to-confirm.png` and `119-toolbar-dock-magnify.png` (frame strips), `120-search-expands.png`, `122-reduced-motion-page.png` (and with the code panel open), `129-dashboard-header.png`, `132-brand-layer.png`, `133-app-shell-390.png`, and `card-lab.png` (A to E, Day and Night). Raw shots in before/ and after/; scripts shoot.mjs, sheet.mjs, scan.mjs and the probes beside them.

# Report: Batch 15

Branch batch-15 (off batch-14), worktree /Volumes/Rui-Storage/Projects/Antonio-w15, 29 Nov 2026. Commits on top of the brief commit: Parts 1 and 2 together, then Part 3, Part 4, and this report. Production build on port 3260, left running for Rui. Nothing pushed, merged or sent to a remote; the main folder (except its screenshots/batch15), other worktrees and ports 3210 to 3250 untouched. No new dependencies.

## Checks at the end
- `npm run check:merge -- 3260`: lint (ESLint and the rules check, 296 files) clean, type check clean, build clean (registry and API snapshot), blocks visual check: 44 shots match their baselines.
- API snapshot: additions only. App Shell's `phoneLayout` and the types `AppShellAction` and `AppShellPhoneLayout`; Card's `look`, `CardIcon` and `CardMedia`. Nothing renamed or removed.
- Every route 200 in Day and Night with no console errors: 265 routes (the new App Shell phone frame included), 530 page loads, 0 problems (screenshots/batch15/routes-scan.txt).
- The fold measured frame by frame at 1440 (tables in Part 1), Day and Night.
- Reduced motion on Part 1 (the fold changes at once) and Part 3 (sheets and screens fade only, every layout still works).
- The phone lab at 390 in Day and Night (Part 3).

## Recon
Read CLAUDE.md, CHANGELOG.md, REPORT-batch11, 13 and 14, sidebar.tsx, app-shell.tsx, brand-mark.tsx, card.tsx, card-lab.tsx, the App Shell and Sidebar demos, and the four blocks on App Shell (Settings, Table with filters, Dashboard header, Empty states).

Measured on /blocks/table-with-filters/preview at 1440, every running animation held at each time. Centre x of each icon in px from the window's left edge. Day and Night were the same.

**Before, folding (open to icons)**

| ms | sidebar width | brand mark | 5 nav icons | avatar |
|---|---|---|---|---|
| open, at rest | 256 | 32 | 26 | 32 |
| 0 | 256 | 24 | 24 | 24 |
| 75 | 206.78 | 24 | 24 | 24 |
| 150 | 94.67 | 24 | 24 | 24 |
| 225 | 56.44 | 24 | 24 | 24 |
| 300 | 48 | 24 | 24 | 24 |

**Before, opening**

| ms | sidebar width | brand mark | 5 nav icons | avatar |
|---|---|---|---|---|
| folded, at rest | 48 | 24 | 24 | 24 |
| 0 | 48 | 32 | 26 | 32 |
| 75 | 97.2 | 32 | 26 | 32 |
| 150 | 209.31 | 32 | 26 | 32 |
| 225 | 247.55 | 32 | 26 | 32 |
| 300 | 256 | 32 | 26 | 32 |

So at frame 0 of every fold the brand mark and avatar jumped 8px and the nav icons 2px, and back on opening. Labels vanished at once (display none), the group titles collapsed their margin, and the rows resized to 28px squares in one step. That is the snap and the shift Rui saw. Vertical positions never moved (86, 116, 146, 176, 206).

One thing read against the brief: it calls the Brand Mark 28. It is 32 (its default, size-8), the same as the avatar. Not a contradiction worth stopping for; it made Part 2's choice simple (below).

## Part 1. The fold, native
In the Sidebar piece, so App Shell, its four blocks and /library/sidebar all get it. The rules are in globals.css ("Sidebar fold"), scoped to sidebars that fold to icons (`collapsible="icon"`, now marked `data-rail`):
- **One icon column**, 32 wide, centre 24 from the sidebar's edge, open and folded. A row's 16 icon sits in it (8 either side); a large row's 32 Brand Mark or Avatar fills it.
- **Labels start at 48**, which is also the folded width. Folding only narrows the sidebar over them.
- **The content keeps its open width.** The sidebar's inner box clips it, and a fixed-width frame inside it means nothing lays out again while the edge moves. The width glides 300 on the even curve, as before.
- **Fades:** everything after a row's icon (labels, counts, chevrons), the group titles, group actions, menu actions, badges and sub lists fade in 150 and keep their place. Nothing collapses, so nothing below moves (group titles leave their gap in the folded rail).
- **Fills:** the selected fill, the pressed fill and the gliding hover highlight paint on a layer under the row. Open it spans the row as before; folded it glides, with the edge, to a square round the icon: 28 for a row, 40 for a large row (4 round the 32 mark). The keyboard outline goes round the square when folded.
- **Tooltips** with the row's name on the folded icons, with the site's overlay entrance (App Shell's nav already had them; the account now has one too).
- **Reduced motion:** width, fades and fills change at once (measured: 0 transitions run on fold).
- Cmd B and the fold button unchanged.

Found and fixed on the way: the Sidebar's hover highlight looked for rows by their slot name, which a Tooltip or Menu trigger renames, so App Shell's nav had no hover at all. It now also finds rows by their place in the menu.

/library/sidebar keeps its first sidebar (it gives its space back) and gains a second, "Folds to icons", built from the Sidebar's own parts. Both answer Cmd B on that page, as two sidebars on one page would.

**After, folding** (Day and Night identical)

| ms | sidebar width | brand mark | 5 nav icons | avatar |
|---|---|---|---|---|
| 0 | 256 | 24 | 24 | 24 |
| 75 | 206.78 | 24 | 24 | 24 |
| 150 | 94.67 | 24 | 24 | 24 |
| 225 | 56.44 | 24 | 24 | 24 |
| 300 | 48 | 24 | 24 | 24 |

**After, opening**

| ms | sidebar width | brand mark | 5 nav icons | avatar |
|---|---|---|---|---|
| 0 | 48 | 24 | 24 | 24 |
| 75 | 97.2 | 24 | 24 | 24 |
| 150 | 209.31 | 24 | 24 | 24 |
| 225 | 247.55 | 24 | 24 | 24 |
| 300 | 256 | 24 | 24 | 24 |

Every icon x is identical in every frame, both ways. The Library's folding sidebar measured the same: brand, 8 menu icons and avatar all on 24 at 0, 75, 150, 225 and 300ms. Folded, the hover square measured 10 to 38 (centred on 24).

## Part 2. Brand and account on the icon line
- **Column width: 32.** Brand Mark and Avatar are both 32 and fit the column exactly; the 16 nav icons centre in it. So no size changed, and the rail stays 48 (8, 32, 8).
- **Names:** the brand name, the account name and every nav label start at 48, open and folded. The gap from a 16 nav icon to its label grows from 10 to 16; that is the price of one line for everything.
- **Sidebar's own parts:** the brand row is the Sidebar's large button rendered as a plain row (not a control, no hover); the account is the Sidebar's large button as the Menu's trigger, inside a Sidebar menu, so it gets the shared hover. No hand built rows. This settles E15.
- The account's chevron sits 8 in from the row's end (it touched the end before).

## Part 3. Phone layouts, a lab
App Shell takes `phoneLayout` (added): `{ layout: "drawer" | "tabs" | "switcher", action? }`. Unset, a phone gets today's shell. It applies below 768; between 768 and 1024 nothing changed. To roll one out, give App Shell a default.

- **A, drawer:** top bar with the menu (44), the page's name and the page's one action (44). The menu opens the whole sidebar (brand, nav, account) as a sheet from the left with the scrim. Its rows are 44 tall.
- **B, tabs:** Overview, Bookings, Schools and Instructors as tabs at the foot, icon over name, the current one in a pill of the selected fill (as the sidebar's current row) and in weight 500. The fifth tab, More, opens a sheet from the bottom with Payouts and the account. Top bar: the page's name and the action.
- **C, switcher:** the page's name is a Popup trigger listing the five sections (rows 44 tall); then the action and the account (a 44 avatar button). No drawer.
- **All three:**
  - The right panel and the takeover fill the screen with a Back control (focus moves to Back; Esc also closes).
  - Bars keep clear of the safe areas.
  - The Page Header's own actions step aside when the bar has the action, so New booking is not on screen twice.
  - Measured at 390 in Day and Night: no control in the shell's bars, tabs, sheets, switcher or menus under 44, nothing off screen, no console errors, the account menu opens from each layout. Same with reduced motion (sheets and screens fade only).

The lab is a "Phone" section at the foot of /library/app-shell: A, B and C, each Day and Night in a 390 by 844 frame running Table with filters (Bookings). Each frame is its own page (/library/app-shell/phone?layout=...&theme=...) so the shell sees a phone's window. The block takes the same `phoneLayout` prop (added, unset by default), passed only by the lab; no block's phone layout changed (all 44 block shots match).

**Fixed in today's phone layout at 390.** Swept all four App Shell blocks and the App Shell preview at 390, at rest, with the drawer open and with the account menu open: no overlaps, no cut text, no controls off screen (tables scroll sideways inside their frame, as designed). Two things were plainly wrong:
1. In the drawer the brand mark and avatar sat 8 right of the nav icons (centres 32, 24, 32). The drawer now gets the same column: all on 24.
2. Found in C, but a Popup fault: near the window's top the list put the current row under the finger and pushed the rows above it off the top edge. Popup now never starts its list above the window (8 clear).

Not changed, since it would be a redesign: today's phone controls are 28 (the top bar's toggle is 24), under the 44 the lab uses. The page content inside every layout (filter chips, table rows, pagination) also keeps its desktop sizes; a phone pass on those pieces is a separate job.

## Part 4. Card: both looks and both slots
All added; every existing card looks the same (44 block shots match):
- `look`: "default" (as before) or "plain" (the border and the content: the title loses its pill and sits at the card's edge, the description and content follow it, the footer loses its rule and fill).
- `CardIcon`: the lab's C. A Brand Mark (32, its family) on the Primary-tinted fill, first in the header; the title and description sit beside it.
- `CardMedia`: the lab's D. First in the card, the picture 6 in from the card's top and sides with corners at 6, concentric with the card's 12; the card drops its top padding.
- Each works with either look (E is plain with media).

/library/card now shows A to E built from the piece in place of the lab. The miniature shows the icon slot, the code sample and the use lines cover the look and both slots, and the Copy prompt and registry item pick them up (built from the same entry and file). card-lab.tsx is in the Bin.

## Baselines refreshed
- In the Parts 1 and 2 commit, all states of Settings, Table with filters, Dashboard header, Empty states and App Shell: the nav labels and the brand and account names moved to the 48 line (the 1440 shots; the 390 ones did not change).
- In the Part 3 commit, the same five: the account row's chevron moved 8 in from the row's end (18 pixels each).

## Marks
Updated (29 Nov, release 0.1.0), replacing the earlier entries for the same pages: Sidebar, App Shell, Popup, Card, and the blocks Settings, Table with filters, Dashboard header and Empty states.

## Calls I made
1. Parts 1 and 2 went in one commit: App Shell's brand and account had to become the Sidebar's own rows for their icons to hold still, so the two parts touched the same lines.
2. Column 32, labels at 48 (Part 2). The other way, a 28 column, would shrink the brand mark and avatar for a 2px tighter label.
3. The width still animates (not a transform), so the page beside the sidebar still resizes as it glides, as today. The sidebar's own content does not lay out again.
4. Group titles keep their space when folded, which leaves gaps in the rail between groups; collapsing them would move the icons below.
5. Group actions sit at the right of their title, so they fade with the title rather than moving into the column.
6. The rail rules live in globals.css (theme first), with the fills on a layer under each row, since the row itself keeps its full width.
7. Phone means below 768 (App Shell's existing phone line); the drawer between 768 and 1024 is unchanged.
8. `phoneLayout` carries the page's action, so the lab is one prop. The Table with filters block got a matching optional prop so the lab could drive it; the brief's "a single prop that only the lab uses" read as allowing that.
9. C as briefed has no place for the account, and Popup is a list of choices, so the account is a 44 avatar button at the end of C's top bar.
10. In B, More is always there (it holds the account), and it is marked when the current page is one of the sections inside it.
11. The phone panel and takeover fade in (the takeover's own entrance) rather than slide.
12. Popup's top edge fix is in the piece, so every Popup gets it.
13. New icon from iconmcp: `menu` (MenuIcon).

## Notes
- The "before" frames in Night were shot before I found the block preview reads its theme from its address, so they show Day; the measurements are the same in both themes.
- `npm run check:merge` still type checks before it builds, so it needs one build first on a cleared .next (Batch 13's note).

## Screenshots
Sheets in screenshots/batch15 (worktree, gitignored), copied to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch15:
- part1.png: the fold at 0, 75, 150, 225 and 300ms, before and after, folding and opening, with a red line through the icon column.
- part2.png: brand, nav and account on the line, open and folded, with the hover square, tooltip and keyboard outline folded, Day and Night.
- part3.png: A, B and C at 390, Day and Night: closed, with the drawer, More sheet or switcher open, the account menu, the right panel and the takeover.
- part4.png: Card A to E from the piece, Day and Night.
- routes-scan.txt, shots/ and the scripts that made them.

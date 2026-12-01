PASSED

# Batch 31e: App Shell's Night panel, phantom fills in the nav, demo rows at the kit's row size, a taller search list

Branch batch-31, worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Port 3410, production build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, server left running. Nothing pushed, merged or sent to a remote. `git diff --stat main -- src/components/ui` prints nothing.

## What changed

- Night: App Shell's panel is now the page's colour, as in Day. The rule that moved borders, fields and fills a step lighter inside the panel is gone.
- The sidebar no longer shows a filled bar where the hidden page list sits on an index.
- On an index, a row reached by keyboard gets one outline round icon and word. Pressing Enter on an icon from a page hands focus to that row.
- Action Bar's demo rows are 28 high and 2 apart, like the nav list. So are the hand-drawn rows on Confirm Popover, Status Dot, Scroll Area and Scroll Progress.
- Search shows 10 rows before it scrolls.

## Checklist for Rui

1. Dashboard header in Night: http://localhost:3410/blocks/dashboard-header. Look at: the panel is the page's colour; the Bookings tile, table and heatmap still read. Shot: dashboard-header-1440-night.png (before and after: before-after/dashboard-header-night-before-after.png)
2. Table with filters in Night: http://localhost:3410/blocks/table-with-filters. Look at: the table frame and fields on the page's colour. Shot: table-with-filters-1440-night.png (before and after: before-after/table-with-filters-night-before-after.png)
3. App Shell page in Night: http://localhost:3410/library/app-shell. Look at: the demos' panels are no longer a lighter grey. Shot: app-shell-1440-night.png
4. Day unchanged: http://localhost:3410/blocks/dashboard-header in Day. Look at: white panel, as before. Shot: dashboard-header-1440-day.png
5. No phantom bar: http://localhost:3410/library/card in Night, click the Motion icon, then move the pointer down the sidebar below the words. Look at: no bar where the hidden list's rows are. Shot: motion-1440-night.png
6. One outline: http://localhost:3410/motion, press Tab until Motion is reached. Look at: one outline round icon and word. Shot: motion-row-focused-1440-night.png
7. Enter on an icon: http://localhost:3410/motion/springs, Tab to the Motion icon, press Enter. Look at: the outline is round the whole Motion row, not the icon's square. Shot: motion-icon-enter-1440-night.png
8. Action Bar: http://localhost:3410/library/action-bar. Look at: rows at the nav list's height and spacing, the bar clear of the last row. Shot: action-bar-1440-night.png
9. Library index miniature: http://localhost:3410/library. Look at: the Action Bar tile's rows match. Shot: library-1440-day.png
10. Search: http://localhost:3410/library/card, press Cmd+K. Look at: 10 rows before it scrolls, the preview at the top. Shot: search-open-card-1920-day.png
11. Scroll Area and Scroll Progress demos: http://localhost:3410/library/scroll-area. Look at: the rules between rows are gone (see call 4). No shot; open the page.

Shots: screenshots/batch31e/shots, 30 PNGs: 7 views at 1440 by 900 and 1920 by 1080, Day and Night, plus the two focus shots. The raw outputs are beside them: check6.txt, check7.txt, check89.txt, routes.txt, check-merge.txt, pairs-night.txt, pairs-day.txt. The before and after shots are in screenshots/batch31e/before-after.

## Recon

- Read CLAUDE.md, REPORT-batch31d.md, the Night tokens, `--sheet`, the `.dark [data-slot="app-shell-panel"]` rule, the sizes block, app-shell.tsx (read only), site-nav.tsx, site-shell.tsx, top-search.tsx, every Library demo and check-blocks/check-merge.
- Only App Shell paints with `bg-sheet`: its panel and right panel, plus the App Shell miniature. The site panel has its own slot name since 31d, so the removed rule never reached it.
- `--size-row` is 30 (menus, selects, comboboxes). The nav list's row is NavItem's `h-7` (28) with NavList's `gap-0.5` (2). Rui's "28 with 2" and check 8 both point at the nav list, so the demo rows use those classes.
- Nothing contradicted the brief.

## What caused each phantom

(a) The filled bar under the words. I reproduced it on the 31d build: on /library/card, click the Motion icon, then move the pointer down the sidebar below the words. The sidebar body's own hover lit a row of the hidden Motion list, at x 52, width 216.
- Cause: the page list is remounted for each new section, and `useFluidHover` (a piece file) only starts in a list when no enclosing list has started. On first load the inner list starts first, so all is well. A list mounted later, inside the body's list that has already started, never starts. It never gets its `data-fluid` marker, so the body's hover counted its hidden rows as its own (hidden rows still have boxes) and lit them through the clear sheet.
- The same bug also left that page list with no hover of its own once you were on a page.
- Fix, in site-nav.tsx only: the page list carries `data-fluid` from its first render. The piece is untouched. The piece bug can bite any list mounted later inside another fluid list; that fix is a piece change for later.

(b) The outline round the icon's square only. Tab to a section icon on a page and press Enter. The icon keeps focus on the index (31c turns its tooltip off rather than remounting it, to keep focus). On an index the icon is out of the tab order, but a focused element keeps its focus-visible outline.
- Fix: arriving at an index with an icon focused hands focus to that row's word.
- The word's outline on an index is drawn on its pseudo element, reaching back over the icon's 28 column, so it runs round icon and word. On a page, the icon keeps its own outline.

## Part 1 pairs, Night, 1440 (computed)

Page rgb(31, 31, 30). Panel rgb(31, 31, 30) on every App Shell (Dashboard header, Table with filters, all four on /library/app-shell).

| Surface | Colour | On |
| --- | --- | --- |
| Panel edge (border) | rgb(53, 53, 53) | page rgb(31, 31, 30) |
| Selected nav row (sidebar, outside the panel) | rgb(43, 43, 43) | page rgb(31, 31, 30) |
| Selected metric tile, Dashboard header | fill rgb(31, 31, 30), border rgb(53, 53, 53) | panel rgb(31, 31, 30): it reads by its border, as in Day (white fill, border rgb(234, 234, 233) on white) |
| Year / By hour switch: selected mark | rgb(53, 53, 53) | track #353535 at 40% on the panel |
| Table frame and row rules | rgb(53, 53, 53) | panel rgb(31, 31, 30) |
| Fields (Search, App Shell demo field) | border rgb(53, 53, 53), fill #353535 at 30% | panel rgb(31, 31, 30) |
| Right panel (App Shell, a booking opened) | rgb(31, 31, 30), left border rgb(53, 53, 53), shadow-paper (rgba(25, 25, 24, .3) 0 1 2, rgba(25, 25, 24, .55) 0 12 32 -8) | panel rgb(31, 31, 30) |
| Heatmap cells | empty rgb(53, 53, 53); levels the text colour at 14, 32, 56, 85% | panel rgb(31, 31, 30) |

Nothing disappeared. The one that changes character is the selected metric tile: its fill now equals the panel and it shows by its border, the way it already does in Day. The right panel likewise matches the panel and is set apart by its border and shadow, as in Day.

## Updated baselines (all Night, all blocks with App Shell)

16 files, committed with Part 1:
- tests/blocks/app-shell-night.png and app-shell-night-390.png
- tests/blocks/dashboard-header-night.png and dashboard-header-night-390.png
- tests/blocks/settings-night.png and settings-night-390.png
- tests/blocks/table-with-filters-night.png and table-with-filters-night-390.png
- tests/blocks/empty-states-first-run-night.png and empty-states-first-run-night-390.png
- tests/blocks/empty-states-no-results-night.png and empty-states-no-results-night-390.png
- tests/blocks/empty-states-error-night.png and empty-states-error-night-390.png
- tests/blocks/empty-states-list-night.png and empty-states-list-night-390.png

No Day shot moved: the check listed only these 16, and the refresh rewrote the Day files byte for byte (git shows no change to them).

## Demo rows

| Page | Old height (pitch) | New height (pitch) |
| --- | --- | --- |
| /library/action-bar | 40 (40) | 28 (30); frame sized from the rows, 320 to 226 high |
| Library index miniature of Action Bar | 40 (40) | 28 (30); frame sized from the rows |
| /library/confirm-popover | 36 (38) | 28 (30) |
| /library/status-dot, In a list | 16 (24) | 28 (30) |
| /library/scroll-area, Vertical | 16 text with rules (33) | 28 (30), rules removed |
| /library/scroll-progress, both demos | 16 text with rules (33) | 28 (30), rules removed |
| /library/link, Quiet list | left: links in a text list, no rows or fills; the Link piece sets the look |
| /library/split-view, /library/resizable | left, the piece sets it (Split View Item) |
| /library/navigation-menu | left, the piece sets it (Navigation Menu Link) |
| /library/skeleton | left, the piece sets it (Skeleton bars) |
| Data Table, Table, Sidebar, App Shell, Tree View, Item and other list pieces | left, the piece sets it |

## Measurements

4. Night, App Shell panel against the page: /blocks/dashboard-header panel rgb(31, 31, 30), page rgb(31, 31, 30). /library/app-shell: all four panels rgb(31, 31, 30), page rgb(31, 31, 30). Table with filters the same. The pairs are in the table above.

5. Day, the same pages: every panel rgb(255, 255, 255), page rgb(255, 255, 255), border rgb(234, 234, 233), unchanged from 31d.

6. Covered list, visible filled elements (fills inside the list, plus the body's hover anywhere but on a whole row):
- /motion, /library, /foundations, /blocks, /get-started, in Night and in Day. Each reached by reload, from a page of its section, from another section's page, and after fold and unfold. Each measured with the pointer swept down the list area, then with the pointer away. Every count is 0.
- /get-started has no pages, so "from a page of its section" does not apply there.
- The Sheet at 820 and at 390, each index in Night and Day: 0.
- The folded rail has no page list, so nothing can show there.
- Every page list reports started (`data-fluid`) in every case.
- For comparison, on the 31d build "from /library/card, pointer in the list area" gave 1 (the bar at 52, 646, 216 by 28).

7. Tab to the Motion row on /motion: focus on the Motion word, focus-visible. The outline's box is 12, 436, 256 by 28 (outline drawn 1px outside it, as Focus E everywhere). The row's box (icon's left to word's right) is 12, 436, 256 by 28: difference 0. The icon has no outline. After Tab to the Motion icon on /motion/springs (its own outline, 28 by 28) and Enter: focus is on the Motion word, with the same box, 0 off.

8. /library/action-bar: rows 28 high, pitch 30 (5 rows). The nav page list: 28 high, pitch 30. The last row ends at 530 and the bar starts at 546 (16 clear). The bar ends 13 above the frame's foot.

9. Search on /library/card:
- 1920 by 1080, Day and Night: 10 rows fully visible; list box 384; results from 87 to 473; the panel's padding starts at 1027.
- 1440 by 900: 10 rows; results end at 473; the padding starts at 847.
- The bound at 1440 by 500: results end at 447, exactly where the panel's padding starts.
- The preview's top is at 88 (results' top plus their border), so it stays top aligned.

Other checks:
1. `git diff --stat main -- src/components/ui` prints nothing. blocks/stage.tsx, the landing and /credits are untouched.
2. `npm run check:merge -- 3410` on a cleared `.next`: lint and rules, build, type check, and the blocks visual check (88 shots match) all clean.
3. Route scan: 428 addresses from the prerender manifest answer 200. /nope, /library/nope, /blocks/nope, /foundations/nope and /motion/nope answer 404. 304 pages loaded in Day and again in Night with no console errors. (31d counted 427 and 278 with a different list; no route was added or removed.)

## Calls I made

1. Night `--sheet` is `var(--antonio-975)`. The Night `--background` is the typed #1f1f1e, which is that step. Other option: point it at `var(--background)`, which would tie the panel to the page token rather than the scale.
2. The phantom is fixed in the site (the page list carries `data-fluid` from its first render), not in `useFluidHover`, because of the guardrail. Other option: fix the hook so a list started later inside another one starts too. That is a piece change for a later batch.
3. The index row's outline is drawn on the word's pseudo element, reaching over the icon column. Focus moves from the icon to its word on arriving at an index. Other option: put the row's link round icon and word as one element. That needs a new structure for the two layers.
4. Scroll Area and Scroll Progress: their rows go to 28 and 2, so the rules between them are removed (a 2px gap cannot hold a rule). Other option: leave both demos as stock lines with rules, as text lists rather than rows.
5. Link's Quiet list stays as it is: these are text links, not rows. Other option: give each link a 28 row.
6. Confirm Popover's row lost its 4px right inset, since its 28 icon button now fills the row's height. Other option: keep the inset.
7. Search's list is capped at 384 (`--spacing(96)`), giving 10 full rows plus part of the next, which shows that it scrolls. The bound below is the room Combobox gives less 50 (the window's 12, the panel's border and 40 padding, the results' borders, less Combobox's own 5). Other option: size it in rows of `--size-row`, which fits less well because group labels sit between rows.
8. No new or Updated marks. Every page this batch changes visibly (App Shell, Action Bar, the four blocks, Confirm Popover, Status Dot, Scroll Area, Scroll Progress) already shows an Updated mark from this release, inside its 30 days. Other option: add batch 31e entries and clear the older ones.
9. The Part 1 registry files (registry.json, public/r) are regenerated by the build, so they went in their own commit just after Part 1. Other option: amend Part 1's commit.
10. site-shell.tsx's comment named the removed rule. I reworded it, since my change orphaned it.

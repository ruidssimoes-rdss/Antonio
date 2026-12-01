PASSED

# Batch 33: rows at 28, the stripped search, one stage per demo, nav hover fixes

Branch batch-33, worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Base: batch-32 (65cbe9b). main does not contain batch-32, and batch-33 already existed on top of it with the brief commit, so I worked on it as it was. Port 3410: production build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`; the server is running again. Nothing pushed, merged or sent to a remote. `git diff --stat 65cbe9b -- src/components/ui` lists one file: `src/components/ui/use-fluid-hover.ts` (21 lines added, 9 removed).

## For Rui to check

1. Search, 1920: http://localhost:3410/library/card, press Cmd+K. Look at: the bar and the results are one width (256), corners 6, no preview, the quiet "Search" and Cmd+K. Shot: search-open-1920-night.png
2. Search, the pin: http://localhost:3410/library/card, press Cmd+K, type "card". Look at: the Card row ends in a pin, not the words "This page". Shot: search-open-1440-day.png (no filter typed, so the Card row sits further down the list)
3. Phone search: http://localhost:3410/library/card at 390 wide, tap the search icon. Look at: rows 28, no blue dots, quiet group labels, the pin on Card. Shot: phone-search-390-night.png
4. Card: http://localhost:3410/library/card. Look at: each demo in its own bordered tile, the name at the top left, the cards centred, A Default first and G Section last. Shot: card-1440-day.png
5. Card's old anchor: http://localhost:3410/library/card#with-action-and-footer. Look at: the page opens on F, With action and footer. Shot: card-anchor-1440-day.png
6. Data Table: http://localhost:3410/library/data-table. Look at: the tiles grow to the table's width (994 at 1440) and stay centred. Shot: data-table-1440-night.png
7. Accordion: http://localhost:3410/library/accordion. Look at: three tiles of one width, centred in the panel. Shot: accordion-1920-day.png
8. Foundations: http://localhost:3410/foundations/size. Look at: the Row specimen reads "Row, 28", each specimen in its own tile. Shot: foundations-size-1920-day.png
9. Motion: http://localhost:3410/motion/springs. Look at: Replay and Reduced motion above the tiles on their left edge, then one tile per part, "Used by" last. Shot: motion-springs-1440-night.png
10. A page with no named demo: http://localhost:3410/library/form. Look at: the whole stage is one tile, the form centred in it. No shot; open the page.
11. Nav hover: http://localhost:3410/library/brand-mark, move the pointer down the page list. Look at: no icon in the left column lights up; put the pointer on an icon and that icon lights. Shot: nav-pointer-on-list-1440-day.png
12. A menu at 28: http://localhost:3410/library/menu, open the menu. Look at: rows 28 high. No shot; open the page.

Shots: screenshots/batch33/shots, 31 PNGs (search, phone search, Card, Data Table, Accordion, Foundations Size, Motion Springs, the nav with the pointer on a list row: 1920 by 1080 and 1440 by 900, Day and Night; the phone search at 390, Day and Night; the Card anchor). The raw outputs are beside them: tiles-light.txt, tiles-dark.txt (check 6, every page and width), routes.txt (check 3). The scripts that took them are in screenshots/batch33/tools. Report and shots copied to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch33/.

## Recon

Files that read `--size-row`:
- Pieces: dropdown-menu.tsx (`menuRow`, shared by Dropdown Menu, Context Menu and Menubar), select.tsx, combobox.tsx, autocomplete.tsx. Command's rows are 28 by their own padding (6 + 16 + 6) and do not read the token.
- Site: foundations/specimens.tsx (the Size page reads the token, so it shows 28 by itself; the States and Elevation specimens), foundations/art.tsx, foundations/theme.ts (lists the token on the Size page), library/miniatures.tsx (Library tiles), library/overview.tsx (the Library's list view).

Block baselines that show an open menu, select, combobox or command list: none. Every block baseline is shot at rest. That is why no baseline moved in Part 1.

## Check 2 and the moved baselines

`npm run check:merge -- 3410`: lint and rules clean, build clean, type check clean, "check:blocks: 88 shots match their baselines", "all clean". No baseline moved, so none were updated.

## Check 3: routes

556 loads (278 addresses, Day and Night: the landing, the five indexes, Credits, every Library, Blocks, Foundations and Motion page, every preview): every one 200, no console errors. /nope, /library/nope, /blocks/nope, /foundations/nope, /motion/nope: 404.

## Check 4: search at 1920 (the same at 1440)

- Bar: left 972, right 1228, width 256, height 28, radius 6, fill the popover colour (Day #ffffff, Night #2b2b2b). No search icon.
- Results: left 972, right 1228, width 256. The four x values: bar 972 and 1228, results 972 and 1228. 6 below the bar, radius 6.
- Rows: 28 high, 2 apart, padding 8 left and 32 right, 13px. Group labels: 28 high, padding 6 by 8, 12px, quiet colour.
- Placeholder, Cmd+K and labels: Night rgb(105, 105, 104) = #696968; Day rgb(142, 142, 141) = #8e8e8d. The Kbd's fill is the bar's fill.
- No preview, no separator, 0 update dots.
- Current page (Card): a pin (16, quiet colour) at the right edge, right padding 8; screen readers hear "This page" (visually hidden text in the row).
- List box: 370 tall. 10 rows show in full on open (two group labels and ten rows).
- Keys: Cmd+K opens with Library overview lit; Arrow Down lights Foundations; Escape closes and focus goes back to Install, where it was; typing "accor" and Enter opens /library/accordion. Cmd+Enter is unchanged code (opens the lit row in a new tab).

## Check 5: phone search at 390

Rows 28 (every row the same), 0 update dots, group labels 28 high, weight 400, quiet colour (Day #8e8e8d, Night #696968). The Card row ends in the pin, with "This page" for screen readers.

## Check 6: one stage per demo

Every Library, Foundations and Motion page (137) at 1920, 1440, 820 and 390, Day and Night: 1,096 page loads, 0 problems. On every page every tile has one left x and one width (min equals max), every name is 17 right and 17 down from its tile's corner (the border and the 16 padding), the stage is centred in the panel to 0px, and nothing scrolls sideways (page 0, panel 0). Full lines in tiles-light.txt and tiles-dark.txt. Samples (x min..max, width min..max):

| Page | 1920 | 1440 | 820 | 390 |
| --- | --- | --- | --- | --- |
| Card, 7 tiles | 740..740, 720..720 | 500..500, 720..720 | 105..105, 662..662 | 16..16, 358..358 |
| Accordion, 3 | 740, 720 | 500, 720 | 105, 662 | 16, 358 |
| Data Table, 3 | 603, 994 | 363, 994 | 105, 662 | 16, 358 |
| Foundations Size, 7 | 740, 720 | 500, 720 | 105, 662 | 16, 358 |
| Motion Springs, 3 | 740, 720 | 500, 720 | 105, 662 | 16, 358 |
| Form (the stage is the tile) | 740, 720 | 500, 720 | 105, 662 | 16, 358 |

- Ten pages have no named demo at all (Form, Prompt Box, Table, Tabs, Timeline, Tree View; Foundations Colour, Type, Spacing, Day and Night): the stage itself is their one tile.
- App Shell opens at Wide, which zooms the whole stage down, so its name offsets read 17 times the zoom (12 at 1440, 15 at 1920, 8 at 820, 5 at 390). Its tiles still share one x and width.
- Controls outside tiles: Motion's Replay and Reduced motion bar on all 15 Motion pages, and the Reset button on Hold to Confirm and Slide to Confirm. Each sits on the tiles' left edge (see call 6).

## Check 7: Card

Names on the stage, in order: Default, Plain, Icon, Media, Plain with media, With action and footer, Section, inside an app panel (letters A to G; the bare preview shows them with their letters). /library/card#with-action-and-footer opens with F's top 237 below the panel's top. /library/card#section-inside-an-app-panel opens on G at the page's foot. Card had no anchors before this batch, so "with-action-and-footer" is F's old name and needed no `alsoAt`. The search index lists pieces, not demo names, so it did not change.

## Check 8: the rail

/library/brand-mark at 1440, the sidebar's icon column (the body list's own hover mark), Day and Night the same:
- Pointer on the Brand Mark row (y 424): rail mark opacity 0; the page list's own mark 1.
- Pointer on the Card row (y 604): rail 0; list 1.
- Pointer on the Accordion row (y 64): rail 0; list 1.
- Pointer in the list's room, top right, off any row: rail 0.
- Pointer on each icon: the mark lights that icon (opacity 1; mark top equals icon top: Get started 376, Foundations 406, Motion 436, Library 466, Blocks 496).

Cause: the sidebar body is one fluid list whose rows (on a page) are the five icons. The page list is a second fluid list inside it. The pointer's moves inside the page list bubble up to the body's list, which lit its nearest row: the icon level with the pointer. Fix, in the hook: the pointer or focus inside a nested list that has started belongs to that list, so the outer mark steps away. On a page, the area beside the icons (the page list and the room around it) is marked `data-fluid-skip`, so the icons' mark shows only while the pointer is on their column.

## Check 9: the hook

- A list mounted later: from /library/card, the Motion icon, then a Motion page. The Motion page list mounts after the body's list has started: `data-fluid` is on it (started: true). Pointer on Genie then Drum: its own mark glides from "4px 94px" to "4px 184px", opacity 1; the rail stays 0.
- The 31e workaround (`data-fluid` written on the page list from its first render) is removed. The hook fix makes it unneeded.
- Hover in every user (pointer over three rows, mark on the row and gliding from the second): Dropdown Menu, Menubar, Command, Navigation Menu, Sidebar, Nav Item, Stat Card (its selected mark), Tabs, Toggle Group, Tree View, Library overview (list view), Moving highlight (the Motion stage's nav list), the header bar (/credits), and the top row search. All started, opacity 1, on their rows, gliding. Two readings that looked off were the script's: Tree View's second "row" was a group holding rows, and Menubar's third row (Publish Maré 2.4) is disabled, so the mark rightly stays on the row before it. The Motion page's `useFluidHover` lines are code samples, not a hook user.

## Removed

- src/app/search-picture.tsx and src/components/search-art.tsx (nothing else used them).
- In top-search.tsx: the Preview component, the lazy SearchPicture import, the Separator, the `art` and `sections` props, the highlighted row state that fed the preview, and the `home` and `section` fields of a row. In site-shell.tsx and layout.tsx: the `art` prop and `searchArt()`.
- PieceMiniature in library/miniatures.tsx (only the search preview used it). BlockMiniature stays (the Blocks grid uses it) but is no longer exported.
- `labelRoom` and `rowColumns` in demos/row.tsx, replaced by `tileRoom` (17: the 16 padding and the 1px border) and nameless `<Row>` tiles.

## The quiet text token

No role resolved to #696968 in Night, so I added one: `--quiet-foreground` (and `text-quiet-foreground`), Night `var(--antonio-750)` #696968, Day `var(--antonio-600)` #8e8e8d. It is noted in globals.css's colour notes. It is used by the top row search (placeholder, Cmd+K, group labels, pin) and the phone search (group labels, pin). No colour value changed.

## Calls

1. The bar is 256 at every width from 768. Below the page header's 672 container width the search drops to its second row; it stays 256 there, centred. Other option: let it fill the second row, as the toprow did before.
2. The list box is 370 (`--spacing(92.5)`): 6 top padding, two labels, ten rows 2 apart, and the 6 foot padding, so ten rows show in full on open. Other option: 364, ending flush on the tenth row with no padding below.
3. Day's quiet colour is antonio 600 #8e8e8d, about 3:1 on white, the same contrast Night's #696968 has on its popover. Other option: antonio 550 #9b9c9b, closer to Night's step distance from muted text but under 3:1.
4. The phone search's new row look is a `stripped` option on `SearchSections`. The landing's palette shares that function, and the landing must not change, so it keeps its dots and "This page". Other option: change both. Credits' old header uses the same dialog, so its phone search changes too.
5. The tile's spacing: padding 16, then the name, then 32 to the demo, then 40 below the demo inside the padding (56 from demo to border). I could not open Rui's Figma frame in this session (permission not granted), so this is my reading of "32 above and 40 below". Other option: 40 including the padding (24 + 16).
6. Controls are not tiles: Motion's Replay and Reduced motion bar, and the Reset buttons on Hold to Confirm and Slide to Confirm sit on the tiles' left edge, outside any tile. Other option: a nameless tile round each, which boxes a lone button.
7. Ten demos set their own column width (Meter, Copy Button, Banner, Link and others, 448 to 672). On a stage that column now spans the page, so the tiles do too, and the width passes to each tile's demo through `--demo-width`, centred (`demoColumns` in row.tsx). Off a stage they are exactly as before. Other option: let the tiles take the narrower width, which leaves the page leaning left, the thing this part removes.
8. Motion's demos stay at most 640 wide inside their tiles (`--demo-width` on the Motion stage), as the old Motion column was. Without it the "Used by" links and the overlay rules' long lines pushed every Motion page to the panel's full width. Other option: no cap, tiles up to the panel's width.
9. Pages with no named demo (ten) get the stage itself as their tile, with the demo centred. Other option: wrap each of those ten demos in a nameless `<Row>`, ten more files.
10. A nameless tile's demo fills the tile's width (the Motion stages, the timing table, States' grid, Elevation's levels). Three items with a fixed width are centred in theirs with `mx-auto`: Ticks ripple's list, the States grid and the Elevation levels. Other option: leave them at the tile's left.
11. Curves and timings' table scrolls in its own box on a phone. The tile's padding left its three columns 8 too narrow at 390 and the panel scrolled sideways by 92. Other option: narrower first columns.
12. The Size page's Geist Mono type sample read "--size-row: 30px;". It is the token's value, so it now reads 28px. Other option: leave the sample text alone.
13. The hook fix has three parts: a list started outside a box no longer takes that box's mark from it (the late start); the pointer or focus in a started nested list is not the outer list's; and a `data-fluid-skip` marker outside a list no longer reaches into it (needed so the page list keeps its own hover under the skip on its area). Other option: fix the rail in the site only, with the page list covering the whole area, which leaves the hook bug for the next nested list.
14. No new or Updated marks. Every piece this batch changes visibly (Menu, Select, Combobox, Autocomplete, Command, Context Menu, Card) already carries an Updated mark from this release, inside its 30 days. The tiles change every stage page alike. Other option: add Batch 33 entries for them.
15. The registry files regenerated by the build (registry.json, public/r) went in their own commit. Other option: fold them into Part 1 and Part 5.
16. dropdown-menu.tsx's comment still says rows are 30 tall. It is a piece file, so the guardrail kept it unchanged. Other option: a one-line comment change in a later batch that may touch pieces.

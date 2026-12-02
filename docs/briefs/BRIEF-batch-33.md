# Batch 33: rows at 28, the stripped search, one stage per demo, nav hover fixes

## Goal
Rui reviewed the shipped shell on 1 Dec and made five calls. Rows in menus and lists go to 28, like nav rows and controls. Search becomes a plain list at the bar's width (he drew it in Figma). Every demo sits in its own bordered stage with its name inside (option A). Two hover bugs in the nav go. The `useFluidHover` piece bug is fixed at its source.

## The guardrail (changed for this batch, it outranks every other line)
Exactly one piece file may change: the file that defines `useFluidHover`, and only for Part 5. `git diff --stat <base> -- src/components/ui` must list that one file or nothing, or the report's first line is FAILED. Everything else is the theme (globals.css) or site code.

## How this runs
One headless session in the worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Base: if main contains batch-32 (Rui merged it), `git switch -c batch-33 main`; otherwise `git switch -c batch-33 batch-32`. Say which in the report. Never commit to main or batch-32. Port 3410: stop the server there, build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it again at the end and leave it running (`nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!`, macOS has no setsid). Commit per part, plain messages, no AI attribution lines. Never merge, push or touch remotes. Do not touch the main folder, other worktrees, other ports, or the Elisio folders if another session is running. No em or en dashes anywhere. No new dependencies. Icons from src/components/icons.tsx only. Public copy: no personal pronouns, nothing cliche. One dated line at the top of CHANGELOG.md.

## 0. Recon (read only)
Read CLAUDE.md, globals.css (sizes block and colour roles, Day and Night), src/app/top-search.tsx, src/components/piece-search.tsx, src/app/site-nav.tsx, src/app/site-shell.tsx, src/app/library/demos/row.tsx and every user of `rowStack`, `rowColumns`, `labelRoom` and `data-demo-stage`, src/app/library/demos/card.tsx, docs/briefs/REPORT-batch31e.md (the useFluidHover notes), the file defining `useFluidHover` and its users. List in the report: every piece and site file that reads `--size-row`, and every block baseline that shows an open menu, select, combobox or command list.

## Part 1. Rows at 28
In globals.css set `--size-row: 28px` (was 30). Nothing else in the sizes block changes. Fix the comment beside it if it names 30. Every menu, select, combobox, command and list row follows. Update the tests/blocks baselines that move because of this and only those; list each with its old and new height in the report. The Foundations Size page shows 28 by itself (it reads the token); check it does.

## Part 2. The stripped search (Rui's Figma frame, PBpgfP359nOBMaILVp1FGg node 164:1003)
Desktop search in src/app/top-search.tsx, from 768:
- The bar: 256 wide, 28 high, radius 6, filled with the popover colour, a 1px border in the popover's border colour, no focus ring change beyond what Input Group does on focus (keep keyboard focus visible: a focus style must remain, quieter is fine). No search icon. Placeholder "Search" and the ⌘K Kbd both in the quiet text colour Rui used (#696968 in Night, which is `--antonio-750`; Night `--muted-foreground` is #adadac). Use an existing role token that resolves to that in Night with a sane Day value; if none exists, add one quiet text role in both themes and say so in the report. The Kbd blends into the bar (same fill).
- The results: exactly the bar's width (256), its left and right edges on the bar's, 6 below it as now, radius 6 (was 12), popover fill and border, the current shadow. No preview column, no separator: remove the Preview component, the lazy SearchPicture import, the `art` prop and everything that only fed them (search-picture.tsx and search-art.tsx only if nothing else uses them; say what was removed).
- The list: padding 6, 2 between rows, group labels ("Pages", "Pieces", the others) 28 high, padding 6 by 8, 12px in the same quiet text colour. Rows 28 high, radius 6, padding left 8, right 32, 13px text, highlighted row filled with the hover fill (#353535 in Night) as now. No update dots (ChangeTag) in search rows. The row for the current page shows a MapPinIcon (16, quiet colour) at the right edge instead of the words "This page"; that row's right padding is 8; the icon carries an accessible name "This page" (visually hidden text or aria-label), so screen readers still hear it.
- Behaviour stays: Cmd+K, arrows, Enter, Cmd+Enter, Escape returning focus, starts-with first, ten rows visible (the list's max height follows the new row height and gap: ten rows plus labels as close as the numbers allow; say the value), the dim and blur behind.
- Phone search (piece-search.tsx, Command dialog): the same row look: no dots, the pin for the current page, rows 28, quiet group labels. No other change to it.

## Part 3. One stage per demo (option A)
Rui's pick from the Figma frames (node 156:986). Today a demo row on a page's stage is three columns (name 160, demo, empty 160) and demos of different widths sit at the left of a column as wide as the widest, so the page leans left. Replace it in demos/row.tsx and the helpers, once, for every Library, Foundations and Motion page:
- From 768, on a stage (inside data-demo-stage), each named demo is a tile: 1px border in the border colour, radius 12, padding 16. The name sits at the tile's top left, 12px quiet text (muted-foreground), one line, truncated if it ever overflows. Under it the demo, centred in the tile, with 32 above and 40 below.
- Every tile on a page has the same width: the page column. The column is centred in the panel and as wide as max(720, the widest demo on the page plus the tile's padding), never wider than the panel's content width. A demo wider than the tile scrolls inside it as it does today, never pushes the page sideways.
- Items on a stage that have no name (a table, tiles that carry their own words: today's `rowColumns` case) sit in the same tile without the name, so the page keeps one edge.
- The device widths (Phone, Tablet, Wide) stay the demo's own width; the tile adds its padding outside it. Replace `labelRoom` with whatever the tile adds and keep every caller right.
- Below 768: the same tile, full width, name on top.
- Anywhere else (the bare previews the blocks check shoots) the row stays exactly as today, so no block baseline moves because of this part.
- Gaps: 16 between tiles (was 32 between rows).
- Hand drawn rows inside demos are not demo rows and do not change.
- Batch 31d and 32 measured "one left edge, names level"; replace that audit with: on every page with a stage, every tile has the same left x and width (print min and max per page), every name is at the tile's top left (print offsets), no horizontal scroll at 1920, 1440, 820 and 390.

## Part 4. Card demos in order
src/app/library/demos/card.tsx: order and letters A Default, B Plain, C Icon, D Media, E Plain with media, F With action and footer, G Section, inside an app panel. A renamed demo keeps its old anchor through `alsoAt`. Search index entries follow if they list demo names.

## Part 5. The nav hover bugs and the hook
a. Rail: with the pointer on a page list row (Library list, Brand Mark), the rail lights the section icon level with the pointer (Foundations). The rail's hover mark must show only while the pointer is over the rail's own icons. Find the cause (likely the same as 31e's phantom: an enclosing fluid list counting rows that are not its own); fix it at the cause.
b. `useFluidHover`: a list mounted later inside another fluid list that has already started never starts (REPORT-batch31e.md). Fix the hook so a list started later inside another starts too, and an enclosing list never counts rows of a started inner list. Then remove the site workaround from 31e (`data-fluid` set on the page list from its first render) if the hook fix makes it unneeded; say whether it went. Check every user of the hook still works: hover glides in menus, dropdowns, menubar, command, navigation menu, sidebar, nav item, stat card, Library overview, Motion, the header bar.

## Do NOT
- No piece change but Part 5b's hook file. No colour value change. No other size change. No token removed or renamed.
- No change to the landing, /credits, blocks/stage.tsx, block content.
- No change to Foundations page content (Batch 32 owns it) beyond what the new row layout and 28 rows do to it.
- No new pages, no motion value changes.
- No push, merge or remote.

## Checks
1. `git diff --stat <base> -- src/components/ui` lists only the useFluidHover file.
2. `npm run check:merge -- 3410` clean; the only moved block baselines are Part 1's, listed.
3. Route scan Day and Night: every address 200, no console errors, unknown addresses 404.
4. Search at 1920: bar and results both 256, left and right edges equal (print the four x values), rows 28, gap 2, no preview, no dots, the pin on the current page with its accessible name, Cmd+K and keys work, focus returns on Escape.
5. Phone search at 390: rows 28, no dots, pin on the current page.
6. Part 3 audit numbers for every page with a stage (see Part 3), Day and Night.
7. Card: names and order A to G; an old anchor (#with-action-and-footer or whatever it was) still opens its demo.
8. Rail: pointer on a list row lights no rail icon (print the rail's hover mark state with the pointer at three list rows); pointer on a rail icon lights that icon.
9. Hook: a list mounted after load inside a started list starts (print `data-fluid` on it); hover glides in each user listed in 5b.

## Common pitfalls
| Symptom | Cause | Fix |
| --- | --- | --- |
| Results wider than the bar | ComboboxContent keeps its old w-160 and max width | width from the anchor, the bar's own width |
| Ten rows no longer fit or fit eleven | max height still 384 from 30 rows | recompute from 28 and the 2 gap |
| Block shots move in Part 3 | the tile applied outside data-demo-stage | tile only on a stage; bare previews unchanged |
| Page scrolls sideways on a wide demo | tile grows with the demo | the tile caps at the panel; the demo scrolls inside |
| Hover dies in menus after 5b | the hook change broke start order | test every user listed, keep the old behaviour for single lists |

## Report back
docs/briefs/REPORT-batch33.md, first line PASSED or FAILED. Then one numbered checklist for Rui, one line per item, each with one full clickable link on http://localhost:3410, the one thing to look at, and the shot's file name. Then measurements for checks 4 to 9, the moved baselines, removed files, the token used for the quiet text, and calls you made, numbered, each with the other option in a few words. Shots at 1920 by 1080 and 1440 by 900, Day and Night: search open, phone search at 390, Card, Data Table, Accordion, one Foundations page, one Motion page, the nav with the pointer on a list row. Shots in screenshots/batch33/shots; copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch33/. Leave the server running on 3410.

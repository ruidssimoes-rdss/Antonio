PASSED

# Batch 31: the António site on the Clean v2 shell

Branch batch-31, off main at e43e2dd (the white Day `--sheet` is there). Port 3410, production build on a cleared `.next`. Nothing pushed, merged or sent to a remote.

Read first: I could not open the Figma file in this session (access to the Figma tools was declined), so the build follows the brief's words, App Shell's Strip measures and the real pieces. The "Figma versus real pieces" list below is therefore only what the brief itself names; please hold the shots against the five screens.

## Checklist for Rui

1. Card, the new page: http://localhost:3410/library/card. Look at: no heading, no box, the toolbar on the centre line, names at the left of each demo. Shot: card-1440-day.png
2. Card's code: http://localhost:3410/library/card, click the Code button (last in the toolbar). Look at: the real Popover over the page, nothing below it moving. Shot: card-code-open-1440-day.png
3. Card previewed in Night, on a Day page: http://localhost:3410/library/card, click the moon. Look at: the demos turn into a full width Night block under the toolbar. Is this right without a box? Shots: card-previewed-night-1440-day.png, card-previewed-day-1440-night.png
4. The nav on a long list: http://localhost:3410/library/truncate. Look at: the last piece in view, Blocks still at the nav's foot, only the piece list scrolling. Shot: card-1440-day.png (same rule)
5. The nav on a short page: http://localhost:3410/get-started. Look at: the five rows centred top to bottom. Shot: get-started-1440-day.png
6. Folded sidebar: http://localhost:3410/library/card, press Cmd+B, hover the Library icon. Look at: the rail and the real Tooltip with "110 pieces". Shot: card-collapsed-tooltip-1440-day.png
7. The mark: http://localhost:3410/library. Look at: the asterisk top left (call 1, needs your word). Shot: library-grid-1440-day.png
8. Library list: http://localhost:3410/library, pick List in the top row. Look at: the list centred both ways at 1920 by 1080. Shot: library-list-1920-day.png
9. Library grid: http://localhost:3410/library, pick Grid. Look at: tiles starting under the top row, filter and switch at the top right. Shot: library-grid-1920-day.png
10. Copy prompt and Install: http://localhost:3410/library/card. Look at: both in the top row, Copy prompt drawn outline (call 3). Shot: card-1440-day.png
11. A Foundations page: http://localhost:3410/foundations/colour. Look at: the same stage, no box. Shot: foundations-colour-1440-day.png
12. A Motion page: http://localhost:3410/motion/springs. Look at: the stage under the toolbar. Shot: motion-springs-1440-day.png
13. A block page: http://localhost:3410/blocks/pricing. Look at: its own title row, stage and code kept as they were, Copy prompt and Install now also in the top row (call 16). Shot: block-pricing-1440-day.png
14. Tablet: http://localhost:3410/library/card at 820 wide. Look at: the rail only; Expand opens the tree in a Sheet. Shot: card-820-day.png
15. Phone: http://localhost:3410/library/card at 390 wide, tap the menu. Look at: the tree in the Sheet, the top row with only "Card", Search as an icon, Install, and Copy prompt in the More menu. Shot: card-390-tree-open-day.png
16. Night panel: http://localhost:3410/library/card in Night. Look at: the panel grey is App Shell's Night panel. Shot: card-1440-night.png
17. Get started copy: http://localhost:3410/get-started, step 4. Look at: one line I changed so it stays true (call 13). Shot: get-started-1440-day.png

All shots are in screenshots/batch31/shots (42 files: the ten views at 1440 by 900 and 1920 by 1080, Day and Night, plus Card at 820 and at 390 with the tree open).

## Recon

Routes before the batch and the layout each used:
- `/`: root layout only (no header). Unchanged.
- `/credits`: root layout with the old header (SiteHeader). Unchanged: the header now shows here only.
- `/get-started`: root layout with the header, its own main.
- `/library`, `/library/<slug>`: library/layout.tsx with the code panel script, the view script and LibraryShell (sidebar on pages, none on the index).
- `/foundations`, `/foundations/<slug>`, `/motion`, `/motion/<slug>`: their layout.tsx with the code panel script and LibraryShell.
- `/blocks`, `/blocks/<slug>`: blocks/layout.tsx with LibraryShell.
- `/library/<slug>/preview`, `/library/app-shell/phone`, `/blocks/<slug>/preview`: LibraryShell passed them through bare.
- `/llms.txt` and `/<section>/<slug>.md`: route handlers, no layout.
Nothing in recon contradicted the brief. Two things it turned up: António has no logo drawing of its own (call 1), and Search Input already takes a shortcut key cap, so the Cmd+K hint is in.

## Figma versus real pieces

Not compared against the drawings (see the note at the top). The differences the brief names, all left as the pieces draw them:
1. Tooltip: light glass with a beak (plain) or a stacked name and hint with no beak (Library and Blocks in the rail), not a dark pill.
2. Popover: the card corner (12), its own 10 padding and paper shadow around the Code Block.
3. Code Block: its own header (title, then Open in a new tab and Copy at the end) and line numbers.
4. Page Header Actions draws the secondary action outline, not the Secondary fill (call 3).
5. The breadcrumb's current crumb is quiet grey (Page Header toprow's rule), so "Get started" and "Library" alone read grey.

## Measurements (checks 4 to 8)

Full output: measure.txt, beside this report in screenshots/batch31.

4. Nav, Day:
- 1440 by 900, /get-started: space above the first row 336, below the last 336.
- 1920 by 1080, /get-started: 426 and 426.
- /library/card, 1440: Card row in view on load; scrolling the list 0 to 400 left the head at 12, the foot at 860 and the Blocks row at 808 (in view); the sidebar itself never scrolled. 1920: head 12, foot 1040, Blocks 988, same.
- /library/truncate (the last piece): in view on load at both sizes (list scrolled to 2676 at 1440, 2496 at 1920); head, foot and Blocks unmoved.
- Counts in the nav: Library 110, Blocks 12. These are `pieces.length` and `blocks.length` (the layout reads the lists; nothing typed).
5. Collapsed (1440 by 900): 5 icons; 291 above and below inside the nav; 301 from Expand to the first icon and 301 from the last to Credits. Hovering Library shows `data-slot="tooltip-content"` reading "Library / 110 pieces", its left edge at 46, right of the icon's right edge at 40, centred on the icon's line (483 and 483). The pre-paint script is in the served page; on a reload, at DOMContentLoaded, `<html data-site-nav="collapsed">` is set, the rail shows and the expanded sidebar does not (no flash). Cmd+B unfolds, Ctrl+B folds again.
6. Top row: Search's centre 860 against the row's 860 at 1440 (difference 0), 1100 and 1100 at 1920. The row starts 41 from the panel's outer top and left edge: its 1px border plus the 40 padding. Rule at rest transparent; after scrolling #eaeae9 (the border token).
7. Card: column centre 860, toolbar cluster centre 860, all 7 demo centres within 0, at 1440; 1100, 1100, 0 at 1920. Code open: every demo row's box identical before and after; the popover is `data-slot="popover-content"`, 525.6 tall at 1440 (60.0 percent of the panel) and 633.6 at 1920 (60.0 percent); the code scrolls inside; the title reads card.tsx; actions Open in a new tab, Copy; Copy put the 851 character sample on the clipboard; Esc closed it and focus was on the Code button. Install copied `npx shadcn@latest add @antonio/card` and read "Copied"; Copy prompt copied the 2048 character prompt.
8. Library index, 1920 by 1080, List: 78 above and 78 below, 127 left and 127 right (centred both ways). From the top row the filter took the list from 110 rows to 11 (Actions); picking Grid and reloading kept Grid.
9. (for completeness) 820: rail only, Expand opens the Sheet. 390: page and panel scroll width 390 (no sideways scroll); Enter on the menu button opens the tree, Esc closes it and focus is back on "Open menu"; picking a row closes it; the crumbs show "Card" only; Install shows; Copy prompt sits in the More menu.
10. Tab order: skip link, sidebar (mark, Collapse, the sections and the open list, Blocks, Credits, theme), top row (Library, Search, Copy prompt, Install), content.

Other checks:
1. `git diff --stat main -- src/components/ui`: empty.
2. `npm run check:merge -- 3410` on a cleared `.next`: all clean (lint and rules, build, type check, blocks visual check: 88 shots match their baselines, none moved, tests/blocks untouched). The first full run failed: the App Shell shots moved, because the bare /library/app-shell/preview draws its demos through Row and my first Row rewrite changed every Row. Fixed by call 22; the second run is the clean one. Full output in check-merge.txt.
3. Route scan: 389 addresses (every page, every preview, the App Shell phone frame, /llms.txt and the Library .md pages) answer 200; /nope, /library/nope, /blocks/nope, /foundations/nope and /motion/nope answer 404. 155 pages loaded in a browser in Day and again in Night: no console errors. No page file was removed or renamed; only the three empty section layouts went (call 14).

## Calls I made

1. The António mark is Brand Mark, plain look, holding the asterisk (AsteriskIcon, "the mark on Sign in and in the Strip sidebar" in icons.tsx). There is no António logo drawing. Other option: Brand Icon, or the word "António".
2. Credits in the rail uses AwardIcon. Other option: BookOpenIcon.
3. Copy prompt and Install are Page Header Actions (secondary, then primary), so Copy prompt folds into its More menu below 448 by itself, as Part 6 asks. The piece draws a secondary action outline, not on the Secondary fill. Other option: two plain Buttons and a hand built More menu.
4. A page hands its end of the top row up through a portal (`TopRowActions`, `PageActions` in site-shell.tsx). The breadcrumb and Search are in the server's markup; the actions arrive at hydration, in their own column, so nothing shifts, but on a hard reload they appear a moment after the rest. Other option: the shell builds every page's actions from the address, which would ship every prompt to the shell.
5. Piece pages start under the top row; only the Library list is centred top to bottom. Other option: Strip's centring on every page.
6. Demo names sit in a 160 column (spacing 40) with 24 to the demo, and an empty one the same width on the right. The frame grows by those columns from 768, so Phone, Tablet and Wide stay the demo's own width. Wide therefore zooms 1440 plus 368: App Shell at wide is a little smaller than before. Other option: names inside the width.
7. Preview theme: when it matches the page, the demos sit on the panel with the panel's Night tokens; when it differs, the demo block takes .dark or .light, that theme's page colour and 40 above and below. Other option: always the page colour, which would show a box in Night.
8. The open list keeps each section's list order (A to Z, as the old sidebar). Other option: sort by name, which would break the page transitions' direction.
9. In the expanded nav a section row is selected only on its index (as the brief says); in the rail the section's icon is selected anywhere inside it.
10. Search Input is read only and opens the command dialog on click, on Enter, and on Cmd+K; its own shortcut cap shows ⌘K.
11. Install per page type (WIRE): a piece `add([pieceItem(piece)])`, as its .md page; a block `add([slug])`, as its prompt; a Foundations or Motion page `addCommand(code)`, the pieces its sample imports or the theme. No type was left without Install.
12. The Code popover's file name is the slug with .tsx, or .css when the code is a token sheet (a few Foundations pages). Other option: always .tsx as the brief words it.
13. Get started step 4 said Copy prompt lives "in the code panel". I changed it to "On every Library, Foundations, Motion and Blocks page, Copy prompt at the top of the page copies a ready prompt". Please check the wording.
14. foundations/, motion/ and blocks/layout.tsx held only LibraryShell, so they went to the Bin with shell.tsx, sidebar.tsx and code-panel.ts. The Library layout keeps only its view script.
15. SidebarTransition and its `.page-side` CSS were only used by the old sidebar, so they are gone. The page transitions are unchanged.
16. Block pages keep BlockView exactly (stage.tsx is untouched): its visible title row, its stage box and its own Copy prompt in the code header. The top row adds Copy prompt and Install, so a block page has Copy prompt twice. Other option: change stage.tsx, which the brief rules out.
17. `tall` stays on PieceView and Workbench but does nothing: with no box the stage always shows whole.
18. `--radius-panel` is in the @theme block, so the registry's theme (registry.json, public/r) now carries it too. Committed with the batch.
19. Collapse and Expand have tooltips, like every other icon control.
20. A new page scrolls the panel back to its top; with #id in the address a demo row still opens on itself.
21. An unknown address shows the 404 inside the shell, with an empty breadcrumb.
22. Row's new look (name column, centred demo, empty column) applies only inside a piece page's stage (`data-demo-stage` on the Workbench frame). Anywhere else, the bare previews included, a Row draws exactly as before, so the previews pass through as today and the blocks check does not move. Other option: refresh the App Shell baselines, which the brief rules out.

Left out because a piece would have had to change: nothing.

Tokens now unused (left in place): `--size-library-nav`, `--size-stage`, `--size-stage-min`, `--size-code-panel`. `--size-stage-offset` is still read by the block stage, which keeps its old height rule. App Shell keeps its own 12 corner; only the site panel uses `--radius-panel` (6).

## Commits

- feat: Batch 31 Part 1, the site shell and nav
- feat: Batch 31 Part 2, the top row
- feat: Batch 31 Part 3, the Library index
- feat: Batch 31 Part 4, piece pages
- feat: Batch 31 Part 5, the other sections
- chore: Batch 31, the registry's theme picks up --radius-panel
- chore: Batch 31 report and changelog

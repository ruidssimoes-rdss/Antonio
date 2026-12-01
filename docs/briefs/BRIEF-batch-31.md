# Batch 31: The António site moves onto the Clean v2 shell

## Goal
Every site route except the landing and /credits sits in one shell, as drawn in the five Clean v2 screens (Figma file PBpgfP359nOBMaILVp1FGg, section 69:2: 111:8 Library list, 113:329 Library grid, 111:478 Card details, 111:754 Card details nav collapsed, 124:986 Card details code open). A sidebar whose nav grows from the middle, one panel, a pinned top row, and piece pages with no stage box and the code in a popover.

## The guardrail (read first, it outranks every other line)
Figma gives layout and behaviour only. Its parts are drawings. Every piece on screen is António's real piece, used as it is, through its existing props: Tooltip, Popover, Code Block, Copy Button, Button, Toggle Group, Separator, Nav Item, Breadcrumb, Page Header, Search Input, Sheet, Dropdown Menu, Scroll Progress, Brand Mark.
- No file under src/components/ui changes in this batch. No named exception has been approved.
- The last check runs `git diff --stat main -- src/components/ui`. Any output means FAILED.
- Where a real piece looks different from the Figma drawing (the Tooltip is light glass with a beak, not a dark pill; the Popover has the card corner and its own padding and shadow; the Code Block has its own header), the real piece wins. List each mismatch in the report. Do not restyle a piece from site code with class overrides to chase the drawing; a width, a max height and placement are the only classes site code passes to a floating piece.
- If a screen cannot be built without changing a piece, build what can be built, leave that part out, and say so in the report. Do not edit the piece.
- Numbers in Figma that are data are never typed in. The Library count (113 in the drawing) is `pieces.length`; the Blocks count is `blocks.length`.

## How this runs
One headless session on branch `batch-31`, made off `main` (main must be at e43e2dd or later: check for the white Day `--sheet` token and stop with FAILED if it is not there), in the worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Port 3410, production build (clear `.next` before each build; build with `NODE_OPTIONS=--dns-result-order=ipv4first`). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or any other port. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3410` must pass at the end. No new dependencies. Icons from iconmcp only (vendored in src/components/icons.tsx; if an icon is missing and iconmcp is not connected, stop and say so). Batch 28 (site blocks) is parked and NOT in this branch.

## 0. Recon (read only, no writes)
Read CLAUDE.md, CHANGELOG.md, src/app/globals.css, docs/blocks.md, docs/briefs/REPORT-batch30.md, REPORT-batch30b.md, REPORT-batch30c.md. Then read and report on:
- src/app/layout.tsx, src/components/site-header.tsx, site-header-bar.tsx, piece-search.tsx, theme-toggle.tsx, change-tag.tsx
- src/app/library/layout.tsx, shell.tsx, sidebar.tsx, overview.tsx, piece-view.tsx, workbench.tsx, phone-lab.tsx, demos/row.tsx, [slug]/page.tsx
- src/app/foundations, motion, blocks: layout.tsx, page.tsx, [slug]/page.tsx, and blocks/stage.tsx
- src/app/get-started/page.tsx and install.ts
- src/app/page-transition.tsx, src/lib/code-panel.ts, src/lib/marks.ts, scripts/routes.mjs
- The pieces this batch uses, to learn their props (read only): app-shell.tsx (the Strip look: its spacing, panel, top row, scrolled rule, phone rule), nav-item.tsx, page-header.tsx (look "toprow"), breadcrumb.tsx, search-input.tsx, tooltip.tsx, popover.tsx, code-block.tsx, copy-button.tsx, sheet.tsx, scroll-progress.tsx, brand-mark.tsx.
List every route and the layout it uses today. Report. Then continue, unless recon contradicts this brief: in that case stop and report.

Why a site shell and not App Shell itself: App Shell's Strip look has Search in the sidebar, no fold to icons and flat nav rows. v2 needs a fold, a tree and no sidebar Search, and App Shell may not change in this batch. So the site gets its own shell file, built from the same pieces and the same spacing as Strip.

## Part 1. The shell
New files: src/app/site-shell.tsx (the frame) and src/app/site-nav.tsx (the sidebar). src/app/layout.tsx renders the shell around every route except: `/`, `/credits`, and the bare `/library/<slug>/preview`, `/library/<slug>/phone`, `/blocks/<slug>/preview`, `/blocks/<slug>/phone` routes, which pass through as today. The old header (SiteHeader) shows on /credits only.
Delete (to the Bin: `osascript -e 'tell application "Finder" to delete POSIX file "<absolute path>"'`, then `git rm --cached`): src/app/library/shell.tsx and src/app/library/sidebar.tsx. The section layouts stop using them.

The frame, copying Strip's measures from app-shell.tsx rather than typing new ones:
- The window's height, on the page colour, Strip's outer padding and Strip's gap between sidebar and panel. The window does not scroll; the panel scrolls itself (Scroll Progress, as Strip does).
- The panel: the `--sheet` surface with the border, `data-slot="app-shell-panel"` so the existing Night panel rule in globals.css applies to it. Its corner is the one token change of this batch: add `--radius-panel` to the theme in globals.css with the value of `--radius-lg`, noted in a comment, and use it on the site panel. App Shell keeps its own corner (it cannot change here); say so in the report.
- A skip link to the panel comes first, as in App Shell.

The sidebar, expanded (Strip's width), three parts in a column: head, nav, foot.
- Head: the António mark (Brand Mark, plain look, as Strip's brand row) linking to `/`, and at the end a ghost icon Button "Collapse sidebar" (PanelLeftIcon).
- Nav: Nav List with hover "sidebar", rows Nav Item look "plain". Five top rows in this order: Get started, Foundations, Motion, Library, Blocks. Library and Blocks carry their count in Nav Item Trailing. There is no Overview row: the section row links to the section's index and is the selected row there.
- The section you are in is open: its pages follow its row, indented one step (Nav Item Children), A to Z as today, each a Nav Item look "plain", the current page selected. Every other section is closed. Get started has no pages.
- New and Updated dots stay at the end of page rows, from Change Tag and src/lib/marks.ts, as today.
- Foot: one row. Credits (Nav Item, links to /credits) and at its end the existing Theme Toggle as a ghost icon Button.
- Gone from the sidebar, on purpose: the Filter field, the Overview rows, the group gap, the right border. Search lives in the top row.

The nav rule (Rui's words: the nav grows from the middle to its maxed height, then scrolls):
- sidebar = head (no shrink) / nav (flex 1, min-height 0, column, justify centre) / foot (no shrink).
- Inside nav, the five section rows never shrink. The open section's page list is the only scroll area (min-height 0, overflow on the block axis). So a short list sits centred with equal space above the first row and below the last; a long one (Library) grows until the nav is full, then scrolls inside, with the rows after it (Blocks) pushed to the bottom of the nav and always visible.
- The open list scrolls inside Scroll Progress, so António's ticks show while scrolling or pointing and fade at rest. Rows keep clear of the ticks the way the current sidebar does (see `tickRoom` in the old sidebar.tsx before deleting it).
- On load and on every page change the current row is in view. Keep the existing behaviour from the old sidebar.tsx (`centreOfCurrent`, the pre-paint script, the glide on later changes, reduced motion in place), pointed at the new scroll area.

The sidebar, collapsed (a rail one icon button wide):
- Top to bottom: the mark; the "Expand sidebar" ghost icon Button under it; the five section icons, centred top to bottom in the space between by the same rule as the nav; at the foot Credits as an icon Button, then the Theme Toggle.
- Section icons are static, from src/components/icons.tsx: RocketIcon (Get started), LayersIcon, MotionRingIcon, LibraryIcon, LayoutBentoIcon. Not Animated Icon (CLAUDE.md does not allow it in nav rows). The current section's icon is the selected one.
- Each icon has the real Tooltip at its right side. Library and Blocks use the Tooltip's `hint` form: the name, and the count as the hint ("113 pieces", "18 blocks", from the lengths). The others are the plain one line form.
- The choice lives on `<html data-site-nav>` and in localStorage (`antonio:site-nav`), set before paint by a small script in the root layout, the same pattern as the Library view choice, so a reload never flashes the other state. Cmd+B and Ctrl+B toggle it, as in App Shell. No fold animation in this batch: the two states swap at once (the folding motion is a later batch).

## Part 2. The top row
Pinned at the panel's top, at the panel's padding, the content scrolling under it with Strip's thin rule once scrolled. Use Page Header look "toprow" with its three slots:
- Start: a Breadcrumb. On a section index, the section's name alone ("Library"). On a page, "Library / Card": the section links to its index, the last crumb is the page and is not a control. Get started is "Get started".
- Centre: Search. A real Search Input in the top row's search slot that opens the existing Command dialog from piece-search.tsx (click, focus then Enter, and Cmd+K as today). The dialog and its index do not change. If Search Input cannot show the Cmd+K hint through its existing props, leave the hint out and report it.
- End (Page Header Actions):
  - Library index: the All Types filter, then the Grid and List switch, moved here from the page body, behaving as today (the stored view choice, the filter menu with counts).
  - Piece pages (Library, Foundations, Motion) and block pages: Copy prompt (Button, secondary) and Install (Button, primary). Copy prompt copies the prompt the page already builds and reads "Copied" for a moment (useCopied). Install is new: it copies the install command for that piece or block, built from what src/app/get-started/install.ts already knows, and reads "Copied" the same way. `// WIRE:` the command per page type. If install.ts cannot give a command for a page type, leave Install off that type and report it.
  - Every other page: nothing.
The page passes its top row content up to the shell (a small context or slot in site-shell.tsx; `// WIRE:`), so the Library index's filter state stays in one place.

## Part 3. The Library index
- No visible heading (the breadcrumb says "Library"). Keep an h1 for screen readers.
- List view: the six column A to Z list as today, in a block of the page's max width (`--size-page`), centred in the panel body both ways while it is shorter than the body (Strip's centring rule); taller, it starts under the top row and scrolls.
- Grid view: the four column tiles as today, same max width, centred side to side, starting under the top row.
- The filter and the switch are in the top row (Part 2), not in the body.

## Part 4. Piece pages: no heading, no stage box
Rewrite src/app/library/piece-view.tsx, workbench.tsx and demos/row.tsx (full files; delete the old code, do not patch around it).
- No visible "Name / one line" heading. Keep an h1 for screen readers. The description stays in the page's metadata.
- No box: the Workbench loses its border, its background, its fixed height and its two column split. The page is a column of the page's max width, centred in the panel: the stage toolbar, then the demos.
- Stage toolbar: one centred cluster in one row: the preview theme Button (ghost, icon), a vertical Separator, the four widths (Toggle Group: Phone, Tablet, Full width, Wide 1440), a vertical Separator, the Code Button. Tooltips as today. Nothing at the row's ends.
- Demos: each demo row (Row) is three columns: the demo's name at the left, right aligned against the demo, in the small quiet text; the demo in the middle; an empty column of the left one's width, so the demo sits on the page's centre line. Rows stack with the existing gap.
- The widths still set the demo frame's max width and Wide still scales, as today. The preview theme still puts `.dark` or `.light` on the demos and passes it to popups (Stage Theme Provider), as today. With no box, the themed area is the block of demos under the toolbar; build it the plainest way and put a shot of Card previewed in Night in the report for Rui to judge.
- Code: the Code Button is the trigger of a real Popover. One button for the whole piece. Popover Content gets a width and a max height (about 60 percent of the panel's height) and nothing else. Inside, the real Code Block: Code Block Header with Code Block Title (the file name, `<slug>.tsx`) and Code Block Actions (Open in a new tab when the page has a preview link, then Code Block Copy Button), then Code Block Content with the piece's code, scrolling inside the max height. Opening it moves nothing on the page. Esc closes it and focus returns to the Code Button.
- The old code panel is gone: delete src/lib/code-panel.ts (to the Bin, as above), its script tags in the section layouts, the `data-code-panel` attribute and its localStorage key. Copy prompt now lives in the top row only.
- Kept as today: the PhoneLab foot on App Shell's page, `tall`, `defaultWidth`, Option with the arrow keys walking the pieces, and the Previous and Next row at the page's foot.

## Part 5. The other sections
Foundations, Motion, Blocks and Get started render in the same shell with the same top row. Foundations and Motion pages use the Workbench, so they take Part 4 as they are. Block pages keep their own stage and frame untouched (src/app/blocks/stage.tsx does not change beyond what moving out of the old shell needs; the blocks visual check must not move). Section indexes lose their visible heading the same way as the Library's and keep their bodies. Get started keeps its body, at the reading width it has today, starting under the top row.
Page transitions: the content keeps its transitions; the sidebar no longer comes and goes, so its transition wrapper is not used.

## Part 6. Tablet and phone
- From 1024: the sidebar, expanded or collapsed as stored.
- 768 to 1023: always the rail. The Expand button there opens the full tree in a real Sheet from the start side instead of widening the sidebar.
- Below 768: no rail; the panel runs edge to edge with Strip's phone padding. A menu Button at the start of the top row opens the same tree in the Sheet. Picking a row closes the Sheet; closing returns focus to the menu Button.
- The top row below 768: the last crumb only, Search as an icon Button, Install stays, Copy prompt moves into a Dropdown Menu behind a More icon Button.
- Demo rows below 768: the name goes above its demo, start aligned; the empty balancing column goes.
- No sideways scroll at 390.

## Do NOT
- No change to any file under src/components/ui. No change to the landing or /credits. No change to any piece's or block's own demo content, to the app blocks, or to tests/blocks baselines.
- No route removed or renamed: every address that answers today answers after, at the same address.
- No token change other than adding `--radius-panel`. Leave tokens that fall out of use in place and list them in the report.
- No new piece, no new look, no On this page column, no per demo code buttons, no hardcoded counts, no Animated Icon in the nav.
- No Batch 28 work. No push, merge or remote.
- No new entries in src/lib/marks.ts (site chrome is not a piece change). One dated line at the top of CHANGELOG.md.

## Checks
1. `git diff --stat main -- src/components/ui` prints nothing.
2. `npm run check:merge -- 3410` clean. Blocks visual check: nothing in tests/blocks moves.
3. Route scan, Day and Night: the same route list as before the batch, every one 200, no console errors, unknown addresses 404.
4. Nav, measured at 1440 by 900 and 1920 by 1080, Day:
   - On /get-started (no open list): space above the first nav row equals space below the last, within 1.
   - On /library/card: the head and foot do not move while the list scrolls; Blocks stays in view; only the piece list scrolls; the Card row is in view on load. Same for the last piece, /library/truncate.
   - The Library count in the nav equals `pieces.length` and the Blocks count `blocks.length`.
5. Collapsed: the five icons are centred top to bottom by the same measure; hovering Library shows the real Tooltip (`data-slot` from tooltip.tsx) at its right; a reload keeps the state with no flash; Cmd+B toggles.
6. Top row: the Search's centre equals the top row's centre within 1; the row sits at the panel's padding; the rule shows only after scrolling.
7. Card page: the toolbar cluster's centre and each demo's centre equal the content column's centre within 1. Open Code: every demo's box is where it was before; the popover is the real Popover, no taller than 60 percent of the panel, scrolls inside; Copy works; Esc closes and focus is back on the Code Button.
8. Library index: List view is centred both ways at 1920 by 1080; the filter and switch work from the top row; the stored view survives a reload.
9. 820 wide: rail only, Expand opens the Sheet. 390 wide: no sideways scroll, the menu opens and closes with the keyboard and returns focus, Install visible, Copy prompt in the More menu.
10. Keyboard: Tab order is skip link, sidebar, top row, content.

## Common pitfalls
| Symptom | Cause | Fix |
| --- | --- | --- |
| The whole sidebar scrolls, or Blocks scrolls away | min-height 0 missing on the nav or the open list | Put min-height 0 on both; only the open list overflows |
| The nav sits at the top on Library | justify centre with a child taller than the nav | Let the open list shrink (flex 1 1 auto, min-height 0), siblings no shrink |
| Night panel is the wrong grey | the panel lost `data-slot="app-shell-panel"` | Keep the slot on the site panel |
| The tooltip or popover looks unlike Figma | Figma's are drawings | Leave the piece alone; list it in the report |
| A count reads 113 | typed from Figma | Use the lists' lengths |
| The sidebar flashes open on reload | state read after paint | Set `data-site-nav` in the pre-paint script |
| Demos jump when Code opens | code rendered in the flow | It must be the Popover, portalled |
| Block shots move | blocks/stage.tsx or a piece was touched | Revert it; blocks keep their stage |

## Report back
docs/briefs/REPORT-batch31.md, first line PASSED or FAILED. Then:
- A numbered checklist for Rui, one line per item, each with one full clickable link on http://localhost:3410, the one thing to look at, and the shot's file name.
- Figma versus real pieces: every mismatch seen, one line each, nothing fixed.
- Measurements for checks 4 to 8.
- Calls you made, numbered, each with the other option in a few words. Anything left out because a piece would have had to change. Tokens now unused.
- Shots in screenshots/batch31/shots at 1440 by 900 and 1920 by 1080, Day and Night: Library list, Library grid, Card, Card collapsed with the Library tooltip, Card with Code open, Card previewed in Night, a Foundations page, a Motion page, Get started, a block page. Plus Card at 820, and Card at 390 with the tree open.
- Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch31/.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3410/ answers (give up after 5 minutes and say so in the report), then stop.

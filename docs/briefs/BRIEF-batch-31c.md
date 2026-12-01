# Batch 31c: the nav sheet, search under the bar, demo alignment, page audit, two bugs, Night preview, Copy prompt, the mark

## Goal
Rui used Batch 31b on localhost:3410 and tuned the nav's motion on a playable prototype. This batch builds what he settled on: icons on every nav row, a sheet of words that tucks behind them, search that opens under its bar, demos on one left edge with their names at the top, every page checked for the new layout, and two bugs fixed (clipped rows, the page slide's direction).

## The guardrail (unchanged, it outranks every other line)
Every piece is António's real piece, used as it is. No file under src/components/ui changes; `git diff --stat main -- src/components/ui` must print nothing, or the report's first line is FAILED. A width, a max height and placement are the only classes site code passes to a floating piece. If something cannot be built without changing a piece, leave it out and say so.

## How this runs
One headless session on the existing branch `batch-31` in the existing worktree /Volumes/Rui-Storage/Projects/Antonio-w31 (no new branch or worktree). Port 3410: stop the server there, build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it again at the end and leave it running. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees or other ports. If the build fails and you cannot fix it, commit what builds, write the report with FAILED first, and stop. No em or en dashes anywhere. `npm run check:merge -- 3410` must pass at the end. No new dependencies (no animation library: CSS transitions and what page-transition.tsx already uses). Icons from src/components/icons.tsx only. Motion uses the duration and curve variables already in globals.css; no new motion values.

## 0. Recon (read only, no writes)
Read CLAUDE.md (the motion rules), docs/briefs/REPORT-batch31b.md, src/app/site-nav.tsx, site-shell.tsx, page-transition.tsx, src/components/piece-search.tsx, src/app/library/workbench.tsx, piece-view.tsx, demos/row.tsx, and the Foundations and Motion page sources (foundations/specimens.tsx, foundations/[slug]/page.tsx, motion/stages.tsx, motion/[slug]/page.tsx). Check out how the page slide's direction is decided (PageNavMark and the orders in src/app/layout.tsx) and why going to the previous page slides the same way as going to the next. Report. Continue unless recon contradicts this brief.

## Part 1. The nav: icons always, a sheet of words over the list
The still layout first:
- The five section icons are always there, on every shell route, in one column at the sidebar's start, centred top to bottom, at the heights Batch 31b measured. They never move, fade or change size.
- Not inside a page (Get started and the four indexes): each icon has its word beside it and, for Library and Blocks, the count at the row's end. The current section's row is selected and its fill spans icon and word as one row.
- Inside a page: the words are gone and the section's page list sits beside the icons, as built in 31b. The selected fill is the icon's square.

The layers (Rui's model, in his words: the list was always there, a sheet slides away to reveal it):
- Bottom layer: the page list of the current section, in its place beside the icons. It never slides, fades or scales. On an index the list is already rendered underneath, covered.
- Top layer: one sheet in the sidebar's own colour, carrying the five words and the two counts, covering the list's area exactly. It sits beside the icons, not over them.
- Going from an index into one of its pages: the sheet slides towards the start edge (left) by its own width and is clipped at the icons' column, so it reads as tucking in behind the icons. The list is uncovered from the end side. The part of the selected fill under the word leaves with the sheet; the square under the icon stays, and its corners are all rounded once the sheet has gone.
- Going from a page back to an index: the sheet slides out from behind the icons and covers the list again.
- Timing: the move duration variable. Into a page on the drum curve; back to an index on the even curve. No line or shadow on the sheet's edge. No delay, no stagger.
- Get started has no list underneath; its sheet simply stays. Going from Get started straight to a page of another section: the list under the sheet is that section's before the sheet moves.
- After the slide, whatever is covered or tucked away is hidden and inert (visibility after the transition ends, `inert`, out of the tab order and unread by screen readers), and visible again before the next slide starts.
- Reduced motion: the two states swap at once.
- Nothing moves on first load or reload: the right state is in the server's markup.

Inside a page each icon keeps its real Tooltip at its end side (the name, and the count as the hint for Library and Blocks). On an index the words do that job, so no tooltips there.

Collapse and Expand use the same idea: nothing in the sidebar moves. The panel grows over the list (or the words) to the rail's edge, and shrinks back to uncover them, on the move duration and the even curve. Hide and inert after the slide, as above. Reduced motion: at once.

Sheets on smaller screens (820 and 390): the same still layout, no sheet motion needed.

## Part 2. Search opens under its bar
Today the top row's Search opens a dialog in the middle of the screen. Rui wants it like a desktop spotlight search:
- You type in the top row's Search itself. The results open directly under it, attached to it, centred on it, at least as wide as it (wider is fine, centred on the bar), with the same groups and rows as today (Pages, Pieces, Blocks, the dots, "This page").
- Cmd+K and Ctrl+K focus the bar and open the results. Arrow keys move through them, Enter opens, Esc closes and returns focus to where it was. Clicking outside closes.
- The page behind gets a subtle dim or blur, lighter than today's. If only the dialog piece's own backdrop is available and it cannot be made lighter without changing a piece, keep it and say so in the report.
- Its position depends only on the bar, so it is the same with the sidebar expanded or collapsed.
- Build it from existing pieces (Search Input with Popover and Command, or Autocomplete, or Combobox: pick the one that needs no piece change and say which). The search index does not change.
- Below 768, where Search is an icon, keep today's dialog.

## Part 3. Demos on one left edge, names at the top
In demos/row.tsx (stage look) and Workbench:
- A demo's name sits level with the top of its demo (first line of the name on the demo's top edge plus the offset that lines the text up with a card's first line), not centred on its height.
- All demos on a page share one left edge. The demos column is as wide as the page's widest demo and is centred on the page's centre line; narrower demos start at that same left edge. Names stay right aligned against the column, with the same gap.
- Below 768 nothing changes (name above its demo).

## Part 4. Every page gets the layout
Rui opened /foundations/focus and found the old look: captions above the demos, the block floating in the middle. Go through every Library, Foundations and Motion page.
- A page whose demos already use Row: check it renders the Part 3 layout.
- A page that builds its own captions or labels (Foundations specimens, Motion stages and the like): move each demo's caption into a Row name so it takes the same layout. Words stay as they are; only where they sit changes. Controls that belong to the stage (Replay, Reduced motion) stay with the stage, above the demos.
- A page that cannot take the layout without changing what it shows (a full sheet, a table of tokens): leave it, and say why.
Put a table in the report: every page, one of "already right", "converted" or "left as is" with the reason.

## Part 5. Two bugs
- Clipping: in the sidebar's page list the focus outline and the selected fill are cut off at the list's edges (seen on /foundations/icons with the Icons row focused). Give the rows room inside the scroll area so nothing is cut, at both ends and at the first and last row. Check the collapsed rail and the Sheets too.
- Page slide direction: going to the next page in a section's list (Accordion to Action Bar) slides in from the end side, which is right. Going to the previous page (Action Bar to Accordion) must slide in from the start side, and today it slides the same way as next. This worked before Batch 31. Fix it for a click in the page list, the Previous and Next row, Option with the arrow keys, and the browser's Back.

## Part 6. Preview in Night is a block around the demos (Rui picked B)
When the preview's theme is the page's theme: nothing changes, the demos sit on the panel with no box. When it differs (Preview in Night on a Day page, or Day on a Night page): the demos sit in one block in that theme's page colour, with the panel's corner (`--radius-panel`), no border, the same space inside it above, below and beside the demos, as wide as the names plus the demos column and centred. The names sit inside the block, in that theme. The toolbar stays outside it, in the page's theme. The block does not run the panel's full width and the panel's scroll fade never lies over it in the other theme's colour: the fade takes the block's colour where it crosses the block, or the block ends before the fade.

## Part 7. Copy prompt is a filled Secondary button
In the top row, Copy prompt and Install are two plain Buttons (secondary, then primary) in place of the Page Header's action slot, so Copy prompt draws on the Secondary fill as in Rui's drawing. Below 448 of the row's width Copy prompt moves into a Dropdown Menu behind a More icon Button and Install stays, done in site code. Block pages still show Install only.

## Part 8. The António mark
Rui's new mark replaces the asterisk in two places only: the site sidebar's head (expanded, collapsed and in the Sheets) and the browser tab icon. Everywhere else the asterisk stays (it is Maré's app mark in demos and blocks; the landing is not touched).
- New file src/components/antonio-mark.tsx: a component that draws this exact path, filled with currentColor, no stroke, taking a className for its size. It is a brand drawing, not an icon, so it does not go in icons.tsx.
  The mark in its square (use in the sidebar head at the size the asterisk had):
  `<svg viewBox="0 0 240 240" fill="currentColor" aria-hidden="true"><path transform="translate(32.814 37.241)" d="M 95.39 0 C 96.91 0 98.32 0.81 99.08 2.13 L 167.43 120.55 C 168.35 122.13 168.14 124.12 166.93 125.49 C 165.72 126.86 163.77 127.3 162.08 126.59 C 135.66 115.35 106.31 113 78.44 119.89 C 50.57 126.78 25.69 142.54 7.55 164.79 C 6.15 166.51 3.66 166.87 1.84 165.61 C 0.01 164.35 -0.54 161.9 0.57 159.98 L 91.71 2.13 L 91.75 2.07 C 92.51 0.79 93.9 0 95.39 0 Z"/></svg>`
- The tab icon: src/app/icon.svg, the same path in a 32 square, larger in its square so it holds at 16:
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>path{fill:#353535}@media (prefers-color-scheme:dark){path{fill:#e2e2e1}}</style><path transform="translate(1.718 2.443) scale(0.16381)" d="M 95.39 0 C 96.91 0 98.32 0.81 99.08 2.13 L 167.43 120.55 C 168.35 122.13 168.14 124.12 166.93 125.49 C 165.72 126.86 163.77 127.3 162.08 126.59 C 135.66 115.35 106.31 113 78.44 119.89 C 50.57 126.78 25.69 142.54 7.55 164.79 C 6.15 166.51 3.66 166.87 1.84 165.61 C 0.01 164.35 -0.54 161.9 0.57 159.98 L 91.71 2.13 L 91.75 2.07 C 92.51 0.79 93.9 0 95.39 0 Z"/></svg>`
  The two colours are António's Day and Night foreground; this file is the one place they are typed, because a tab icon cannot read the theme. If src/app/favicon.ico would still win in browsers, move it to the Bin (`osascript -e 'tell application "Finder" to delete POSIX file "<absolute path>"'`, then `git rm --cached`) and say so in the report.
- In the sidebar head the mark keeps its link to `/` and its accessible name "António".

## Do NOT
- No change under src/components/ui. No change to blocks/stage.tsx, tests/blocks baselines, the landing or /credits.
- The asterisk stays everywhere except the site sidebar's head and the tab icon.
- No new dependency, token or motion value. No new entries in src/lib/marks.ts. One dated line at the top of CHANGELOG.md.
- No route removed or renamed. No push, merge or remote.

## Checks
1. `git diff --stat main -- src/components/ui` prints nothing.
2. `npm run check:merge -- 3410` clean; nothing in tests/blocks moves.
3. Route scan Day and Night as in 31b: same list, all 200, no console errors, unknown addresses 404.
4. Icons: the top edge of each of the five icons is identical (difference 0) on /get-started, /library, /library/card, /motion, a Motion page, /foundations, /blocks, at 1440 by 900 and 1920 by 1080. On the indexes each icon has its word beside it.
5. The sheet, from /library clicking Card, sampled every 50 ms through the move: the list rows' positions do not change (difference 0), their opacity stays 1, the icons do not move, and only the sheet's transform changes, towards the start. Back to /library: the reverse. With reduced motion: no intermediate frames. After the move the sheet is not focusable and has visibility hidden; on an index the covered list is inert.
6. A reload on /library/card and on /library shows the right state in the first paint with no movement.
7. Collapse on /library/card: the list's rows do not move while the panel's start edge travels; after it they are hidden and inert.
8. Search: click the bar on /library/card, type "acc": the results' top edge is under the bar's bottom edge (within 8), their centre equals the bar's centre (within 1), expanded and collapsed. Cmd+K opens it, Enter on Accordion goes there, Esc returns focus.
9. /library/card: every demo's left edge is identical (difference 0); each name's first line is level with its demo's top (within 8); the demos column's centre equals the page's centre line (within 1).
10. /foundations/focus, /foundations/icons, /motion/springs and three more converted pages: names at the left, level with the top, demos on one left edge.
11. /foundations/icons: Tab to the Icons row: the whole outline is visible (the outline's box lies inside the scroll area's visible box on all four sides).
12. /library/accordion to /library/action-bar by the Next link: the incoming page starts at the end side. Then Previous: it starts at the start side. The same by a click in the list and by Option with the arrows.

13. /library/card, Preview in Night on a Day page: one Night block around the names and demos, panel corner, not full width, the toolbar outside it in Day; no white fade over it. Back to Day: no block.
14. /library/card top row: Copy prompt has the Secondary fill; at 390 it is in the More menu and Install shows. /blocks/pricing: Install only.
15. The sidebar head shows the new mark at /library, /library/card, collapsed and in the Sheet; /icon.svg answers 200 and the page's head links it; the asterisk still shows in the App Shell demo and the blocks.

## Common pitfalls
| Symptom | Cause | Fix |
| --- | --- | --- |
| The list seems to slide or fade in | the list is rendered only after the route changes | render the section's list under the sheet on the index too, covered and inert |
| The sheet shows over the icons | the sheet spans the whole sidebar | it covers only the list's area, clipped at the icons' column |
| A flash of the wrong state on reload | the state is set after hydration | derive it from the address in the server's markup |
| The selected fill is cut square for a moment | one fill spans icon and word | two parts: the square stays, the word's part rides the sheet |
| Tab reaches rows you cannot see | covered layers left focusable | `inert` and visibility hidden after the transition |
| Block shots move | Row changed outside the stage | scope the change to the stage look |

## Report back
docs/briefs/REPORT-batch31c.md, first line PASSED or FAILED. A numbered checklist for Rui, one line per item, each with one full clickable link on http://localhost:3410, the one thing to look at, and the shot's file name. Measurements for checks 4 to 12. The Part 4 table. Which pieces Part 2 was built from. Calls you made, numbered, each with the other option in a few words. Shots in screenshots/batch31c/shots at 1440 by 900 and 1920 by 1080, Day and Night: Library index, Card, the sheet halfway (one frame), search open on Card, Foundations Focus, Foundations Icons with the row focused, a Motion page, Card collapsed, Card previewed in the other theme. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch31c/. Leave the server running on 3410.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!` and wait until http://localhost:3410/ answers.

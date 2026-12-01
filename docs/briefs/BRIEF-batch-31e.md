# Batch 31e: App Shell's Night panel, phantom fills in the nav, demo rows at the kit's row size, a taller search list

## Goal
Rui clicked through Batch 31d on localhost:3410 and found three things still wrong. This batch fixes them so the shell can go to his merge decision.

## The guardrail
No file under src/components/ui changes; `git diff --stat main -- src/components/ui` must print nothing, or the report's first line is FAILED. This batch changes one theme token in globals.css, on Rui's word. If Part 1 cannot be done without changing a piece, stop Part 1, leave the token as it is, say so, and do the other parts.

## How this runs
One headless session on the existing branch `batch-31` in the existing worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Port 3410: stop the server there, build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it again at the end and leave it running. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees or other ports. If the build fails and you cannot fix it, commit what builds, write the report with FAILED first, and stop. No em or en dashes anywhere. No new dependencies or motion values.

## 0. Recon (read only, no writes)
Read CLAUDE.md, docs/briefs/REPORT-batch31d.md, src/app/globals.css (the Night tokens, `--sheet`, the `.dark [data-slot="app-shell-panel"]` rule and its comment, the sizes block), src/components/ui/app-shell.tsx (read only), src/app/site-nav.tsx, site-shell.tsx, top-search.tsx, src/app/library/demos (every demo that draws its own rows of a list or table by hand), tests/blocks and how `check:merge` compares and how baselines are updated. Reproduce Part 2's two symptoms before changing anything and say what causes each. Report. Continue unless recon contradicts this brief.

## Part 1. App Shell's panel in Night is the page's colour (Rui's word)
Rui, looking at /blocks/dashboard-header and /library/app-shell in Night: "the colours have not been corrected in the app shells, the playground is still that light grey." Batch 31d fixed the site's own panel only. The App Shell piece's panel paints with `--sheet`, which in Night is antonio 900, lighter than the page and lighter than the cards on it. In Day `--sheet` is white like the page. Night follows the same rule.
- In `.dark`, `--sheet` becomes the page's colour (the same value `--background` has there, by reference to the same scale step, not a new value).
- The rule `.dark [data-slot="app-shell-panel"]` that moves border, input, secondary, muted, track, selected and control edge one step up inside the panel exists only because the panel was lighter. Remove it and its comment. Inside the panel those take the page's ordinary Night values.
- Check every surface inside an App Shell in Night after this: the panel's edge against the page, the selected nav row, the selected metric tab on Dashboard header, table borders, fields, the right panel and its shadow, the heatmap's cells. Each must still read (print the two colours for each pair). If one disappears, say which; do not invent a value to fix it.
- The App Shell miniature in miniatures.tsx follows on its own (it uses `bg-sheet`).
- Block baselines: Night shots of blocks that use App Shell will move. Before updating, save the old and new shot of Dashboard header and Table with filters side by side into screenshots/batch31e/before-after. Then update only the baselines that changed because of this token, and list every file updated. A Day baseline that moves is a failure: stop and report.

## Part 2. Phantom fills in the nav
Seen by Rui on /motion (an index) in Night, pointer away from the sidebar: (a) a filled bar with no words at the place of a row of the hidden page list, under the worded nav; (b) an outline around the Motion icon's square only, while the row's fill spans icon and word.
- (a) No fill, hover mark or selected mark of the covered list may show while the sheet covers it, on any index, in Day or Night, after any route there (from a page of that section, from another section, on reload, after folding and unfolding). The list is hidden and inert when covered; its moving hover mark and selected mark are part of it and hide with it.
- (b) Focus on an index row shows one outline around the whole row (icon and word), never around the icon's square alone. Inside a page the icon keeps its own outline.
- Check the same for the folded rail and the Sheets at 820 and 390.

## Part 3. Demo rows use the kit's row size
/library/action-bar draws its list rows by hand at 40 high. The kit's row is `--size-row` with the row gap the nav and menus use. Rui: "is it not supposed to be 28 with 2 spacing?"
- The Action Bar demo's rows take the kit's row height and gap, read from the tokens and classes the menus and the nav list use, not typed. The frame's height follows so the bar still sits clear of the last row.
- Every other Library demo that draws list or table rows by hand (not through a piece): bring it to the same row size where the piece being shown does not set its own. List each in the report: page, old height, new height, or "left, the piece sets it".
- The Library index miniature of Action Bar matches.

## Part 4. Search list shows more rows
The results list shows about six rows before it scrolls. Give the results a taller max height (a max height class on the Combobox content or list, which the guardrail allows) so about ten rows show at 1080 high, never taller than the space under the bar less the panel's padding. The preview column stays top aligned.

## Do NOT
- No change under src/components/ui. No change to blocks/stage.tsx, the landing or /credits.
- No colour value is invented: Part 1 points `--sheet` at an existing step and removes one rule, nothing else in the theme changes.
- No Day baseline changes. No baseline changes for any reason other than Part 1.
- No new dependency or motion value. One dated line at the top of CHANGELOG.md.
- No push, merge or remote.

## Checks
1. `git diff --stat main -- src/components/ui` prints nothing.
2. `npm run check:merge -- 3410` clean after the baseline update; the list of updated baselines is in the report and every one is a Night shot of a block with App Shell.
3. Route scan Day and Night as in 31d: all 200, no console errors, unknown addresses 404.
4. Night, /blocks/dashboard-header and /library/app-shell: the App Shell panel's computed background equals the page's. The pairs from Part 1, each with both colours.
5. Day, the same two pages: unchanged from 31d (print the panel's background).
6. /motion, /library, /foundations, /blocks, /get-started in Night and Day, reached four ways each (reload, from a page of the section, from another section, after fold and unfold): count of visible filled elements inside the covered list is 0.
7. Tab to the Motion row on /motion: the outline's box equals the row's box (within 2).
8. /library/action-bar: the rows' height and pitch equal the nav page list's (print both).
9. Search open on /library/card at 1920 by 1080: count of rows visible without scrolling is 10 or more; at 1440 by 900 the results end above the panel's bottom padding.

## Common pitfalls
| Symptom | Cause | Fix |
| --- | --- | --- |
| The selected tab or row vanishes inside App Shell in Night | it was drawn with the page colour on the lighter panel | report the pair; do not type a new colour |
| Day shots move | the token was changed outside `.dark` | only the Night value changes |
| The phantom bar comes back after a route change | the hover mark is positioned by script after the list is hidden | hide the mark with the list, and clear it when the list is covered |
| Two outlines on an index row | the icon link and the row link both take focus styles | one outline on the row; the icon is out of the tab order there (as 31c built) |
| The Action Bar's bar overlaps the last row | the frame kept its old height | size the frame from the rows |

## Report back
docs/briefs/REPORT-batch31e.md, first line PASSED or FAILED. Then "What changed" in a few plain lines, then a numbered checklist for Rui, one line per item, each with one full clickable link on http://localhost:3410, the one thing to look at, and the shot's file name. Then what caused each phantom, the pairs from Part 1, the list of updated baselines, the demo rows table, measurements for checks 4 to 9, and calls you made, numbered, each with the other option in a few words. Shots in screenshots/batch31e/shots at 1440 by 900 and 1920 by 1080, Day and Night: Dashboard header block, Table with filters block, the App Shell page, Motion index, Library index, Action Bar, search open on Card. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch31e/. Leave the server running on 3410.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!` and wait until http://localhost:3410/ answers.

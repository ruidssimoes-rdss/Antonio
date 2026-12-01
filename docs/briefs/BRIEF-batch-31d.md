# Batch 31d: Night canvas, search with a preview and a blur, the other theme preview removed, demo names

## Goal
Rui clicked through Batch 31c on localhost:3410. This batch fixes what he found: the Night canvas is too light, search has no blur and its list looks unstyled, and the preview in the other theme causes more trouble than it is worth, so it goes. When this is done the site shell is ready for his merge decision.

## The guardrail (unchanged, it outranks every other line)
Every piece is António's real piece, used as it is. No file under src/components/ui changes; `git diff --stat main -- src/components/ui` must print nothing, or the report's first line is FAILED. A width, a max height and placement are the only classes site code passes to a floating piece; what sits inside it (children) is site code. If something cannot be built without changing a piece, leave it out and say so.

## How this runs
One headless session on the existing branch `batch-31` in the existing worktree /Volumes/Rui-Storage/Projects/Antonio-w31 (no new branch or worktree). Port 3410: stop the server there, build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it again at the end and leave it running. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees or other ports. If the build fails and you cannot fix it, commit what builds, write the report with FAILED first, and stop. No em or en dashes anywhere. `npm run check:merge -- 3410` must pass at the end. No new dependencies. Icons from src/components/icons.tsx only. Motion uses the duration and curve variables already in globals.css; no new motion values.

## 0. Recon (read only, no writes)
Read CLAUDE.md, docs/briefs/REPORT-batch31c.md, src/app/site-shell.tsx, top-search.tsx, src/components/piece-search.tsx, src/app/library/workbench.tsx, piece-view.tsx, overview.tsx, miniatures.tsx, demos/row.tsx, foundations/specimens.tsx, motion/stage.tsx, and the four index pages (how each index draws the picture on a tile). In globals.css read the Night tokens and the `.dark [data-slot="app-shell-panel"]` rule. Find every place the site panel's `data-slot="app-shell-panel"` is read (CSS and scripts). Find whether Foundations, Motion or block pages have their own "Preview in Night / Day" control besides Workbench's. Report. Continue unless recon contradicts this brief.

## Part 1. Night canvas is the page's colour (Rui picked Y)
Today the site's panel (site-shell.tsx, the element with `bg-sheet` and `md:rounded-panel`) uses `--sheet`, which in Night is antonio 900: lighter than the sidebar and lighter than the cards that sit on it. In Day the panel is the same white as the page. Night must follow the same rule.
- The site panel takes the page's colour (`bg-background`) in both themes. Its border and corner stay.
- The Night rule that moves border, input, secondary, muted, track, selected and control edge one step up inside `[data-slot="app-shell-panel"]` must no longer apply to the site's panel: inside it those take the page's ordinary Night values, as they did before Batch 31. Do this in site code (the site panel stops carrying that slot name; give it its own, and update whatever read the old one). Do not change the rule, `--sheet`, or any token: the App Shell piece and the blocks keep their look.
- Anything else in site code that paints with `bg-sheet` to match the panel (the top row, sticky bars, fades, the search bar) follows the panel.

## Part 2. The preview in the other theme is removed
Rui: "it is creating a massive headache for everything, get rid of it." The whole site already switches theme with the control in the sidebar's foot.
- Remove from Workbench's toolbar the Preview in Night / Preview in Day button and its separator, the `previewDark` state, the themed block around names and demos, BlockBackdrop and everything that exists only for them (CSS included). The demos sit on the panel in the page's theme, always, at the Part 3 positions of Batch 31c. Nothing shifts sideways any more.
- The toolbar keeps the widths and Code, centred as now.
- If recon found the same control on Foundations or Motion stages, remove it there the same way. Block pages: do not touch blocks/stage.tsx; if they have their own theme preview, leave it and say so.
- Delete, do not hide. No dead props or unused imports left behind.

## Part 3. Search: a preview beside the list, a subtle blur behind (Rui picked C)
Rui's words on the build: "there is no blur", "the list is really basic and has almost no styling". He picked from a mock: the list on the left, a preview of the highlighted row on the right, no letter tiles on the rows, no footer of key hints.
- The results still open under the top row's bar, centred on it, from the same Combobox. They are wider now: about 160 in spacing units (640), never wider than the panel minus its padding.
- Inside: two columns. Left, the list, with today's groups (Pages, Pieces, Blocks, Foundations, Motion), the change dots and "This page". Right, a preview column about 62 in spacing units wide, separated by a full height divider: the picture of the highlighted row on a muted tile, and under it the row's name and its section in quiet text. The preview follows the highlight (arrows and pointer), with no animation.
- The picture: for a piece, the same picture its tile shows on the Library index; for a block, a Foundations page or a Motion page, the picture its tile shows on that index. For the five section pages, and any row with no picture, the section's icon on the muted tile. Pictures must not run their live demos' motion in the preview unless the index tile already does at rest. If reusing an index picture needs a piece change or pulls every demo's code into every page's bundle in a way that slows the first load, load the pictures only when search first opens, and say what you did.
- Rows: no icon or letter at the row's start. The letters that match what was typed are in medium weight. Within each group, names that start with what was typed come before names that only contain it. The first row is highlighted.
- No footer, no key hints.
- Nothing found: one quiet line in the list column, "Nothing matches that.", and the preview column empty.
- The blur: while search is open the page behind (sidebar and panel, everything under the top row as built in 31c) gets the existing dim plus a subtle blur: Tailwind's smallest backdrop blur step. If António's Dialog backdrop already blurs, never more than that. It comes and goes with the dim on the same duration. Reduced motion: at once.
- Keys, focus return, Cmd+Enter, the position with the sidebar folded, and the dialog below 768 stay as built.

## Part 4. Demo names are names
- /foundations/focus: the three names become "Typing in a field", "Reached by keyboard", "After a click". If the longer wording explains something the name no longer says, it goes under the name as a second quiet line only if Row already has a place for a hint; otherwise drop it.
- Every other Library, Foundations and Motion page: do not change names. List in the report every demo name longer than four words or wrapping past two lines at 1920 (page, name), so Rui can decide.

## Do NOT
- No change under src/components/ui. No change to blocks/stage.tsx, tests/blocks baselines, the landing or /credits.
- No change to `--sheet`, to any token, or to the `.dark [data-slot="app-shell-panel"]` rule.
- No new dependency, token or motion value. One dated line at the top of CHANGELOG.md.
- No route removed or renamed. No push, merge or remote.
- Nothing from Batch 31c's nav, sheet, fold, demo alignment, Copy prompt or mark changes.

## Checks
1. `git diff --stat main -- src/components/ui` prints nothing.
2. `npm run check:merge -- 3410` clean; nothing in tests/blocks moves.
3. Route scan Day and Night as in 31c: same list, all 200, no console errors, unknown addresses 404.
4. Night, /library/card, /library, /foundations/focus, /motion/springs, /blocks: the panel's computed background equals the body's (print both). A card's border on /library/card is visible against the panel (print both colours). Day: the same pages unchanged from 31c (panel white).
5. The App Shell demo on /library/app-shell in Night and the 88 block shots: unchanged.
6. /library/card: no element with the label "Preview in Night" or "Preview in Day"; the toolbar is centred on the page's centre line (within 1); every demo's left edge is where 31c measured it.
7. `grep -rn "previewDark\|BlockBackdrop" src` prints nothing.
8. Search on /library/card at 1440 and 1920, Day and Night: open with Cmd+K; the results' top is under the bar (within 8), centre on the bar's centre (within 1), expanded and folded. Type "ca": first row Calendar, Card and Carousel before Hover Card, Stat Card and Truncate; arrow down to Card: the preview shows Card's picture and "This page" still shows on its row. Type "zzz": the nothing line. Esc returns focus.
9. With search open: the scrim's computed backdrop filter is a blur (print it), and none when closed.
10. First load of /library/card without opening search: note the page's JS size before and after this batch (from the build output).
11. /foundations/focus: the three new names, each on one line at 1440.

## Common pitfalls
| Symptom | Cause | Fix |
| --- | --- | --- |
| Night cards vanish into the panel | the step up rule still applies or the border token was moved | the site panel no longer carries the app shell slot name; borders take the page's Night value |
| App Shell demo or block shots change | `--sheet` or the shared rule was edited | revert; only site code changes |
| The top row or a fade shows a lighter band in Night | a leftover `bg-sheet` in site code | follow the panel's colour |
| The preview column makes the list jump in width | the column is rendered only when a picture exists | the column is always there, at a fixed width |
| Typing lags | every index picture mounts on each keystroke | render only the highlighted row's picture |
| The blur shows over the top row or the results | the blur sits on a layer above them | it lives on the scrim, under the top row and the results |
| Demos shift after the preview is removed | a wrapper from the themed block was left in | remove it; measure against 31c |

## Report back
docs/briefs/REPORT-batch31d.md, first line PASSED or FAILED. Then a numbered checklist for Rui, one line per item, each with one full clickable link on http://localhost:3410, the one thing to look at, and the shot's file name. Keep it short and clear: what changed, in his words, before any measurements. Then measurements for checks 4 to 11, where the pictures in the preview come from, the list of long demo names (Part 4), and calls you made, numbered, each with the other option in a few words. Shots in screenshots/batch31d/shots at 1440 by 900 and 1920 by 1080, Day and Night: Card, Library index, search open empty on Card, search with "ca" and Card highlighted, search with nothing found, search open with the sidebar folded, Foundations Focus, the App Shell page. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch31d/. Leave the server running on 3410.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!` and wait until http://localhost:3410/ answers.

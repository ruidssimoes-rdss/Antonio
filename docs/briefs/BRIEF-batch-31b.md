# Batch 31b: the two column nav, centred pages, plain demo names

## Goal
Rui used Batch 31 on localhost:3410 and drew a fix (Figma file PBpgfP359nOBMaILVp1FGg, frame 135:945 "MOCK (Rui) 2 / Nav on a piece page", sidebar 135:946). The section icons become a slim rail that never moves, and the section's page list opens beside it. Short pages sit centred instead of hanging from the top. Demo names lose their letters.

## The guardrail (unchanged from Batch 31, it outranks every other line)
Figma gives layout and behaviour only. Every piece is António's real piece, used as it is. No file under src/components/ui changes; `git diff --stat main -- src/components/ui` must print nothing, or the report's first line is FAILED. A mismatch with the drawing is reported, not fixed. If something cannot be built without changing a piece, leave it out and say so.

## How this runs
One headless session on the existing branch `batch-31` in the existing worktree /Volumes/Rui-Storage/Projects/Antonio-w31 (do not make a new branch or worktree). Port 3410: stop the server that is running there, build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it again at the end and leave it running. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees or other ports. If the build fails and you cannot fix it, commit what builds, write the report with FAILED first, and stop. No em or en dashes anywhere. `npm run check:merge -- 3410` must pass at the end. No new dependencies. Icons from src/components/icons.tsx only.

## 0. Recon (read only, no writes)
A first session on this brief was stopped at 14:57 because one rule was wrong (it has since been corrected here). It left uncommitted edits in the worktree (site-nav.tsx, site-shell.tsx, workbench.tsx, piece-view.tsx, demos/row.tsx, blocks/[slug]/page.tsx). Read `git diff` first: keep what fits this brief, redo what does not.
Read docs/briefs/BRIEF-batch-31.md and REPORT-batch31.md, then src/app/site-shell.tsx, site-nav.tsx, library/workbench.tsx, library/piece-view.tsx, library/demos/row.tsx, and three demo files (demos/card.tsx, accordion.tsx, button.tsx) to see where the letters in demo names ("A Default", "B Plain") come from. Report. Continue unless recon contradicts this brief.

## Part 1. The two column nav (rewrite src/app/site-nav.tsx in full)
The sidebar keeps its width, its head (mark, Collapse button) and its foot (Credits, theme) exactly as built.

On a page inside a section (/library/<slug>, /foundations/<slug>, /motion/<slug>, /blocks/<slug>), and only there, the body between head and foot is two columns:
- Column 1, the rail: one icon button wide. The five section icons, centred top to bottom in the body, the same icons, order, spacing and selected state as the folded rail from Batch 31. Each links to its section's index (Get started to /get-started). Each has the real Tooltip at its right side: the name, and for Library and Blocks the count as the hint, from the lists' lengths.
- Column 2, the page list: the rest of the sidebar's width. The current section's pages, A to Z as today, Nav Item look "plain", the current page selected, New and Updated dots at the row's end. No section row above them, no indent, no count.
- A list shorter than the body sits centred top to bottom, on the same centre line as the rail's icons. A longer one fills the body and scrolls inside Scroll Progress with the ticks, as built. The rail never scrolls and never moves.
- On load and on a page change the current row is in view (keep the built behaviour).

Everywhere you are not inside a page (/get-started and the four section indexes: /library, /foundations, /motion, /blocks): the worded nav, five rows centred top to bottom, counts on Library and Blocks, the current section's row selected, and NO page list under any row (Rui: the Library index must not open with its list expanded; the index itself shows the pages). Its rows must sit at exactly the same heights as the rail's icons (same row height and gap), so going from an index into a page, the five items do not move up or down: the words leave, the list arrives. Figma: frame 135:589 is the index, 135:945 a page, 135:1081 a short list, 135:1217 a short page.

Collapse: hides column 2 (or the words on an index and Get started) and leaves the rail. This is the folded state already built; the stored choice, the pre-paint script and Cmd+B stay.
No animation in this batch: the states swap at once.

Smaller screens: 768 to 1023 stays rail only, and Expand opens a Sheet holding the same two columns. Below 768 the menu Button opens the same Sheet. On an index and on Get started the Sheet holds the worded nav.

Gone: the page list nested under its section row, everywhere.

## Part 2. Pages sit in the middle
Piece pages (Library, Foundations, Motion) on a screen taller than their content:
- The stage toolbar stays where it is, under the top row. It must not move when the preview width or theme changes.
- The demos sit centred top to bottom in the space between the toolbar and the Previous and Next row.
- The Previous and Next row sits at the foot of the panel body.
- Content taller than the body starts under the toolbar and scrolls, as built, with Previous and Next after it.
Section indexes and Get started are not changed.

## Part 3. Plain demo names
On a page's stage a demo's name shows without its leading letter: "Default", not "A Default". Do this where the name is drawn (demos/row.tsx, stage look only), not by editing demo files: the bare previews, the anchors (#id links) and the blocks check must not move. If the letters do not follow one pattern (a single capital letter, a space, then the name), stop that part and list the exceptions in the report.

## Part 4. The Wide button only where it helps
The fourth width, "Wide desktop, 1440", shows only on pieces whose page sets `defaultWidth="wide"` (App Shell today). Every other page shows Phone, Tablet and Full width.

## Part 5. Block pages
Block pages keep their own Copy prompt in their code header, so the top row there shows Install only.

## Do NOT
- No change under src/components/ui. No change to demo files, to blocks/stage.tsx, to tests/blocks baselines, to the landing or /credits.
- No change to how Preview in Night looks, to the Copy prompt button's look, or to the mark: Rui decides those separately.
- No route removed or renamed. No new tokens. No new entries in src/lib/marks.ts. One dated line at the top of CHANGELOG.md.
- No push, merge or remote.

## Checks
1. `git diff --stat main -- src/components/ui` prints nothing.
2. `npm run check:merge -- 3410` clean; nothing in tests/blocks moves.
3. Route scan Day and Night as in Batch 31: same list, all 200, no console errors, unknown addresses 404.
4. Measured at 1440 by 900 and 1920 by 1080, Day: the top edge of each of the five section items is identical (difference 0) on /get-started, /library, /library/card, /library/truncate, /motion, one Motion page, /foundations and /blocks. On /library, /motion, /foundations and /blocks the nav shows five worded rows and no page list.
5. One Motion page (a short list): the list's centre equals the rail's centre within 1. /library/card: the list fills the body, only it scrolls, Card is in view on load; same for /library/truncate.
6. Collapsed on /library/card: the list is gone, the rail's icons are where they were (difference 0). Reload keeps it, no flash. Cmd+B toggles.
7. /library/accordion at 1920 by 1080: space above the demos (from the toolbar) equals space below them (to the Previous and Next row) within 1; Previous and Next is at the body's foot. Clicking Phone, Tablet and Full width leaves the toolbar's position unchanged (difference 0).
8. /library/card: demo names read "With action and footer", "Default", "Plain", "Icon", "Media". /library/card#<an id that worked before> still opens on its row. Three widths show; /library/app-shell shows four.
9. A block page's top row shows Install only.
10. 820 and 390: Expand and the menu open the Sheet with the rail and the list; no sideways scroll at 390; focus returns on close.

## Common pitfalls
| Symptom | Cause | Fix |
| --- | --- | --- |
| Icons shift a few pixels between Get started and a section | the worded rows and the rail use different heights or gaps | one shared row height and gap for both |
| The short list hugs the top | the list's box is not the body's height | give column 2 the full height, centre inside it, min-height 0 |
| The toolbar jumps when a width is picked | the toolbar is inside the centred block | centre only the demos, keep the toolbar outside |
| Block shots move | Row changed outside the stage | scope the name change to the stage look, as Batch 31's call 22 did |

## Report back
docs/briefs/REPORT-batch31b.md, first line PASSED or FAILED. A numbered checklist for Rui, one line per item, each with one full clickable link on http://localhost:3410, the one thing to look at, and the shot's file name. Measurements for checks 4 to 8. Calls you made, numbered, each with the other option in a few words. Shots in screenshots/batch31b/shots at 1440 by 900 and 1920 by 1080, Day and Night: Get started, Library index (grid), Card, Card collapsed, a Motion page, Accordion, a block page; plus Card at 820 with the Sheet open and at 390 with the Sheet open. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch31b/. Leave the server running on 3410.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!` and wait until http://localhost:3410/ answers.

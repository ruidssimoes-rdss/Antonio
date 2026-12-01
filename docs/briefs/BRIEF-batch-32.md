# Batch 32: Foundations made right: facts fixed, Colour as the model page, a Layout page, an Icons browser

## Goal
Rui has asked for a real check of Foundations for a long time. The eleven pages show specimens with a one line "why" and several state things that are wrong or leave out what the code has. This batch audits every page against the code, fixes what is wrong, makes Colour the model page (with contrast shown), adds a Layout page and turns Icons into a browser of every icon.

## The guardrail (unchanged, it outranks every other line)
Every piece is António's real piece, used as it is. No file under src/components/ui changes; `git diff --stat main -- src/components/ui` must print nothing, or the report's first line is FAILED. If something cannot be built without changing a piece, leave it out and say so.

## How this runs
One headless session in the existing worktree /Volumes/Rui-Storage/Projects/Antonio-w31. First create branch `batch-32` from the head of `batch-31` and work there (`git switch -c batch-32`); never commit to batch-31 or main. Port 3410: stop the server there, build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it again at the end and leave it running. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees or other ports. If the build fails and you cannot fix it, commit what builds, write the report with FAILED first, and stop. No em or en dashes anywhere. `npm run check:merge -- 3410` must pass at the end. No new dependencies. Icons from src/components/icons.tsx only. Copy on public pages uses no personal pronouns (no I, my, you, your), nothing cliche.

## 0. Recon (read only, no writes): the audit
Read CLAUDE.md, src/app/globals.css in full, src/app/foundations (page.tsx, [slug]/page.tsx, specimens.tsx), demos/row.tsx, the search index and the nav orders in src/app/layout.tsx, src/components/icons.tsx.
For each of the eleven pages (Colour, Type, Size, Corners, Spacing, States, Focus, Marks, Icons, Elevation, Day and Night) list: every statement on the page that the code contradicts; every token in globals.css that belongs to the page's subject and is not shown; whether each shown token is used by at least one piece. This table goes in the report as written, before any change. Continue unless recon contradicts this brief.

## Part 1. Facts fixed on the existing pages
Fix what the audit finds. Known already:
- Type: the "why" line says two sizes while the page shows nine; the page never names the faces. Name Inter and Geist Mono and show a mono specimen. The line must match what is shown.
- Colour: the status colours (destructive, success and any others in globals.css, with their ink values) and `--scrim` are missing from the roles table.
- Size: the named sizes that pieces share (`--size-row`, `--size-row-label`, `--size-pill`, `--size-thumb`, `--size-focus`) are not shown. Site layout sizes (stage, tile, code panel and the like) do not belong on this page.
- Corners: the page shows three radii, the theme has nine steps plus thumb and panel. Show every step a piece uses, each with one piece that uses it; list unused steps in the report, do not delete them.
- Elevation: `--thumb-shadow` and `--scrim` are not shown; add the two materials (`--blur-glass`, `--grain`) as rows here, each with where it is used. If a material is used nowhere, say so in the report and leave it off the page.
- Day and Night: one short paragraph on how the switch works (the class, the stored choice, the system setting), from the code.
Rules: words stay short and plain; a page says nothing the code does not do.

## Part 2. The radius steps follow the theme
In globals.css the radius steps are typed as fixed values next to `--radius`. Derive each step from `--radius` the way stock shadcn does, only where the computed value stays exactly what it is today. Print every step's computed value before and after; if any step cannot be derived without changing its value, leave it typed and say so. The 88 block shots must not move.

## Part 3. Colour is the model page
- Every role in the table shows, beside its swatch, the contrast ratio of its text on its surface, computed in the browser from the live tokens (so it is right in Day and in Night), to one decimal, with a quiet "AA" beside ratios of 4.5 or more and a plain "below 4.5" beside the rest. Nothing is typed by hand.
- Each row can be copied on its own: a Copy Button on the row copies the token's name.
- Under the table, one short "Use" list: which role for what (page, card, quiet text, borders, selected, status), one line each.
- List in the report any pair below 4.5 that carries text. Do not change any colour.

## Part 4. A Layout page
New Foundations page "Layout", after Spacing in the order, built from the same page template and demo rows: the page width and gutters (`--size-page`, `--size-page-gutters`), the breakpoints the kit uses (from the CSS, not invented), and the App Shell's regions (sidebar, rail, panel, aside) drawn with the real App Shell piece at a small size, each region named. Add it to the Foundations index (with a picture in the style of the other tiles), the nav order, the search index and the Previous and Next chain.

## Part 5. Icons is a browser
/foundations/icons keeps its current rows at the top (sizes, stroke, in a Button) and adds below them every icon exported from src/components/icons.tsx in a grid: a Search Input above it that filters by name as typed, the count shown, each tile with the icon and its name, a click copies the name and says so with the piece António uses for that elsewhere. One line on labelling an icon only Button (it needs an accessible name), shown with a real Button and Tooltip. No icon is added or redrawn.

## Part 6. Two small fixes outside Foundations (the only Library and Motion changes allowed)
a. Nine demo names wrap to three lines at 1920. Rename them, the name only; the demo, its code and its order stay. Find each by its current name in the site's demo files (not under src/components/ui).

| Page | Current name | New name |
| --- | --- | --- |
| /foundations/corners | Outer corner equals inner corner plus padding: 12 = 6 + 6 | Nested corners: 12 = 6 + 6 |
| /library/action-bar | Pick rows to show the bar; close or Escape clears the selection | Selection bar |
| /library/data-table | Resize, reorder, sort, filter, hide columns, select, page (kept between visits) | Full table, kept between visits |
| /library/meter | Thresholds: warning from 75 percent, destructive from 90 | Thresholds at 75 and 90 |
| /library/page-header | Top row, the app panel's first: where it sits, Search, the action | Top row of the app panel |
| /library/search-input | Expands: click or Tab to open, Escape or leave it empty to close | Expands on click or Tab |
| /library/toolbar | Formatting: one Tab stop, arrow keys move between items | Formatting, one Tab stop |
| /library/toolbar | Dock: the button under the pointer grows, keyboard focus too | Dock, grows under the pointer |
| /motion/moving-highlight | Tabs: the indicator moves on a pick, hover glides across the strip | Tabs, indicator and hover |

If a name is also a search index entry or an anchor, update it there too. After the change no demo name on these nine wraps past two lines at 1920 (measure and print).

b. /library/scroll-area and /library/scroll-progress: Batch 31e set the hand drawn demo rows to 28 high and 2 apart and the rules between rows were lost. Put the rules back between rows (the border token the rows used before 31e, see `git log -p` on the demo files), keeping 28 high. Site demo code only, no piece change. Shots of both pages, Day and Night, in the report.

## Do NOT
- No change under src/components/ui. No change to blocks/stage.tsx, tests/blocks baselines, the landing or /credits.
- No colour, size or radius value changes its computed value. No token removed or renamed.
- No new pages beyond Layout. No do and don't sections. No change to Library, Motion or Blocks pages beyond Part 6, and none to the nav, search (except index entries for the renamed demos) or the shell.
- No new dependency or motion value. One dated line at the top of CHANGELOG.md.
- No push, merge or remote.

## Checks
1. `git diff --stat main -- src/components/ui` prints nothing.
2. `npm run check:merge -- 3410` clean; nothing in tests/blocks moves.
3. Route scan Day and Night: all addresses 200 including /foundations/layout, no console errors, unknown addresses 404.
4. Radius: the before and after table of computed values, identical.
5. /foundations/colour in Day and Night: every ratio printed next to an independent calculation from the two computed colours (difference under 0.1). Copy on one row puts the token's name on the clipboard.
6. /foundations/icons: the count on the page equals the number of icons exported from icons.tsx (print both); typing "arrow" narrows the grid; a click copies the name.
7. /foundations/layout: reached from the index, the nav list, search and Previous and Next; the demo rows sit on the page's one left edge with names level, as Batch 31c measured elsewhere.
8. Part 6: the nine names measured at 1920 (lines each), the two scroll pages with rules back.
9. Every Foundations page: demos on one left edge, names level (the 31c audit numbers), no horizontal scroll at 1440, 820 and 390.
10. Type: the "why" line and the specimens agree (print the line and the count).

## Common pitfalls
| Symptom | Cause | Fix |
| --- | --- | --- |
| Block shots move | a radius step changed by a fraction after deriving it | keep that step typed, say so |
| Ratios wrong in Night | computed once on the server | compute in the browser after the theme class is set, again when it changes |
| Ratios wrong for see through colours | alpha ignored | flatten the colour over its surface before computing |
| The icons page is slow | every icon in the first paint above the fold | fine at this count; do not add a virtual list |
| Layout page invents numbers | values typed instead of read | every number on the page is read from a token or the CSS |

## Report back
docs/briefs/REPORT-batch32.md, first line PASSED or FAILED. Then a numbered checklist for Rui, one line per item, each with one full clickable link on http://localhost:3410, the one thing to look at, and the shot's file name. Then the audit table from recon (page, what was wrong, what was missing, what was done), the pairs below 4.5, unused radius steps and unused materials, measurements for checks 4 to 10, and calls you made, numbered, each with the other option in a few words. Shots in screenshots/batch32/shots at 1440 by 900 and 1920 by 1080, Day and Night: the Foundations index and all twelve pages, plus Icons filtered by "arrow". Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch32/. Leave the server running on 3410.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!` and wait until http://localhost:3410/ answers.

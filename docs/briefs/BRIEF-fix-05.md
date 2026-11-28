# Fix 05: Rui's notes on Fix 03 and 04 (28 Nov 14:32), and a picks board

## How this runs
Two parts, each its own headless session. Your prompt names the part. Do that part only, then stop.
- Branch `fix-05`, created off main (60f261a, Fix 03 and 04 live) by the runner. Commit at the end of your part with a plain message. Never merge, push or touch remotes.
- If the build fails and you cannot fix it inside your part, commit what builds, write the report with FAILED as its first line, and stop.
- Ports 3210 and 3212 hold stale servers; use another port and a production build.
- No em or en dashes anywhere. Example content stays in the Maré world (CLAUDE.md).
- Numbers below are claude/REVIEW-LIST items (78 to 106).

## Read first
CLAUDE.md, src/app/globals.css, top 20 lines of CHANGELOG.md, docs/briefs/BRIEF-fix-03.md section "Checks at the end of every part" (screenshots, sheets, frame strips, report with Calls I made), REPORT-fix03-part1.md (fluid hover, nav filter), REPORT-fix03-part2.md (tags), REPORT-fix04.md (tile, Badge).

## Part 1: direct fixes
1. **79, nav hover too faint in Day.** In the section sidebars (Library, Foundations, Motion) only, the fluid hover fill goes one clear step darker on António's grey scale, using an existing token. Night: check it still reads and stays under the Night ceiling; adjust only if it is equally faint there. Other lists keep their hover (Rui: "works beautifully"). Report the before and after token and the measured contrast against the sidebar background.
2. **93, names wrap in the sidebar.** "Segmented Control" with a tag wraps to two lines. No sidebar row ever wraps. Measure the longest name in each section with the widest tag (today the word "Updated"; Part 2 may replace it with an icon) and widen the section sidebar just enough for it on one line at the current type size. If that would take the sidebar past 280px, stop at 280 and truncate with an ellipsis, full name in a tooltip. Report the old and new width and check 1180 and 1024 layouts still hold (Fix 03 Part 2 rules).
3. **96, code panel closed by default.** On every piece page and Motion page the code panel starts closed. Opening it keeps it open while moving between pages; closing it keeps it closed (the same storage the panel already uses, if any; else local storage with try/catch). Below 1280 the panel sits under the stage as now, also closed by default.
4. **Sidebar scrolls to the current page.** Opening a page from the overview, Cmd K, a link, Back or Forward, or a reload: if the current row is outside the sidebar's visible area, the sidebar scrolls so the row sits in the middle. If it is already visible, nothing moves. No animation on first load or reload; on later page changes a short scroll on `--duration-move` and `--ease-drum` is fine, none with reduced motion. The sticky filter stays put. Works with a filter active.
Checks and sheet as in Fix 03: sidebar hover Day and Night before and after; the widest names in each section; a piece page with the panel closed, then open on the next page; the sidebar arriving at Toast, Tree View and the last Motion page from their overviews.

## Part 2: picks board (no changes to the site)
Build `docs/briefs/fix05-board.html` and screenshot it to `screenshots/fix05/board-day.png` and `board-night.png` (split above 8000px). Use António's real tokens, fonts and pieces (render them on a hidden route, or import globals.css into the board); icons from iconmcp. Each option is a letter, drawn at real size and at 2x, Day and Night. No code changes outside the board and its route; if you add a route for it, remove it before committing.
1. **85, New and Updated as an icon, not a word.** Rui: a small icon is neater than the words; it is only a signal. Options (search iconmcp for each, pick the best drawn one):
   - A. Sparkle or fireworks for New in `--cobalt`; Updated a small filled dot in `--muted-foreground`.
   - B. Bell for New in `--cobalt`; Updated the same bell outlined in `--muted-foreground`.
   - C. A 6px cobalt dot for New; a 6px ring in `--muted-foreground` for Updated.
   - D. Claude's own best idea, if better than the three.
   Show each in a sidebar row (with and without the hover), a Library list row, Cmd K result, and on a grid tile (both placements below). Icon size 12 or 14, whichever sits better against 13px text; say which.
2. **Tile tag placement** (Rui's mockup): X. top right inside the well, inset 8px; Y. after the name in the label row (today). Show with the option A icon and with today's word pill.
3. **87, landing release bar.** Today: a big grey "1.0" square, the "Open library" button and a search button in a bordered box, three different heights. Options:
   - A. No box: "Open library" and the search button side by side at one height; "1.0" as a small tag beside the page heading.
   - B. One row in the box: "1.0" as a small inline tag at the start, then the two buttons, all one height, box padding equal on all sides.
   - C. No box: "Open library" button with the search as a field next to it (placeholder "Search pieces", Cmd K hint), "1.0" in the footer line ("Built by Rui Simoes with the António library, 1.0").
   Show each in the landing's real layout at 1920 and 390.
4. **100, Badge less round.** Rui finds the pills far too round. Options: A. 4px corners; B. 6px corners; C. full pill (today) for comparison. Padding for A and B: back to 8px text sides and 6px icon sides (the optical edge fix only applies to pills); say if a different value looks better. Show every Badge variant plus a status column in the Data Table.
Report docs/briefs/REPORT-fix05-part2.md: one line per option with what it is and Claude's pick with one reason.

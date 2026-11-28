# Fix 06: build Rui's picks from the Fix 05 board, and his landing bar

## How this runs
One part, one headless session, on branch `fix-05` (Fix 05 Part 1 and the board are on it; not merged). Commit at the end with a plain message. Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. Ports 3210 and 3212 hold stale servers; use another port and a production build. No em or en dashes. Example content stays in the Maré world.

## Read first
CLAUDE.md, src/app/globals.css, top 20 lines of CHANGELOG.md, docs/briefs/BRIEF-fix-03.md "Checks at the end of every part", docs/briefs/REPORT-fix05-part1.md, docs/briefs/REPORT-fix05-part2.md and docs/briefs/fix05-board.html (the picked options are drawn there; build them exactly).

## Rui's picks (28 Nov 15:18)
1. **85 D: New and Updated as a mark, not a word.** New: the ai-sparkle from iconmcp, filled, in `--cobalt`, 12px (vendor the filled version into icons.tsx as the board did). Updated: a 6px dot in `--cobalt`. Everywhere the word pill shows today: section sidebars, Library list rows, Library grid tiles, Cmd K results. Each mark has role="img" and an aria-label ("New" or "Updated"), and a tooltip on hover or keyboard focus of its row reading "New" or "Updated 28 Nov" (the date from the data). Same 30 day expiry from src/lib/changes.ts. Night: the Night `--cobalt`. Keep the Badge `new` variant only if anything still uses it; if nothing does, remove it and say so.
2. **Tile tag: Y.** On grid tiles the mark sits right after the name in the label row (not in the well).
3. **Sidebar width.** With the mark at 12px, re-measure the longest name plus mark in each section and set the shared sidebar width back down to the smallest that fits all of them on one line (Fix 05 Part 1 went to 276 for the word; 240 is expected to fit). "Springs (Slider and Switch)" must fit on one line. Add the safety the Fix 05 brief asked for: any row that would still wrap truncates with an ellipsis and shows its full name in a tooltip. Check 1180 and 1024 layouts.
4. **100 B: Badge corners 6px.** `--radius-md` (6px, António's control corner) on every Badge variant, text side padding back to 8px, icon side 6px (the pill optical fix no longer applies). Check every place a Badge shows (Data Table status column, Badge page, Filter Bar chip, anything else found) for clipping or wrap.
5. **87: Rui's landing design** (his screenshot 28 Nov 15:06), replacing the boxed release bar:
   - The two buttons sit under the word drum, left aligned with the drum's words.
   - Primary button "Explore library" (sentence case) linking to /library, a real link.
   - Outline button with the search icon and "Search", plus a small ⌘K key hint (the Kbd piece) at its right end; it opens the same Cmd K palette as the header search.
   - Both buttons the same height, one size (the landing's current button size or `lg`, whichever matches the screenshot proportions best; say which). Gap between them as in the screenshot (about 16px at 1x).
   - Night: the outline button's border is the Night `--border` token, as Day uses `--border`, never a near white line. Primary in Night as the Button piece already does it.
   - The space between the drum and the buttons equals the space between the heading and the drum. The drum's bottom fade never runs over the buttons.
   - The buttons are visible without scrolling at 1440 by 900 and 390 by 844. If the drum pushes them below the fold, shorten the drum's visible height, do not move the buttons elsewhere.
   - The box, the big "1.0" square and the old buttons are removed. "1.0" goes at the end of the footer credit: "Built by Rui Simoes with the António library, 1.0".
   - Keyboard: Tab reaches Explore library then Search; Enter on Search opens the palette; Cmd click on Explore library opens a new tab.

## Checks
Build and type-check clean. Every changed page 200 in Day and Night, no console errors. Keyboard and reduced motion passes. Sheet `screenshots/fix06/fix06-sheet-day.png` and `-night.png` (split above 8000px): sidebar of each section with marks (one row hovered with its tooltip), Library list and grid, Cmd K, the widest names, Badge page and Data Table status column, landing at 1920, 1440 by 900 (full first screen) and 390 by 844 (full first screen), plus the Search button's ⌘K hint at 2x. CHANGELOG line. Report docs/briefs/REPORT-fix06.md with Calls I made.

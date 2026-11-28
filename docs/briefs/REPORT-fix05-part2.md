# Report: Fix 05 Part 2, picks board (85, tile tag, 87, 100)

Branch fix-05. No site changes: the board was rendered on a temporary route (src/app/fix05-board), exported and the route removed before committing. Production build and type-check clean after removal.

- Board: docs/briefs/fix05-board.html. Self-contained (globals.css as built, Inter and Geist Mono inlined, no scripts but a Day and Night switch, top right). Open it straight from the folder; the landing shots load from screenshots/fix05/part2/.
- Screenshots: screenshots/fix05/board-day-a.png, -b, -c and board-night-a.png, -b, -c (board is 19,256px tall, split in three).
- Script and raw results: screenshots/fix05/part2/shoot.py and shoot.json (statuses, bar control heights, console errors: none in the board file, Day or Night).
- Screenshots are git-ignored in this repo (as in Part 1), so they are on disk only, not in the commit.

## 85. New and Updated as an icon
Every option shown in a sidebar row (one row hovered, one current), Library list rows (one hovered), Cmd K results and both tile placements, at 1x and 2x. Today's word pill shown first for comparison.
- A. ai-sparkle outline in cobalt for New, 6px filled dot in --muted-foreground for Updated. Fireworks was tried: eight 1px strokes and four dots turn to fuzz at 12px, so the sparkle stands for A.
- B. Bell filled in cobalt for New, the same bell outlined in --muted-foreground for Updated. Reads as notifications, and the grey outline bell looks like a control.
- C. 6px cobalt dot for New, 6px --muted-foreground ring (1px) for Updated. The ring is the weakest mark on the board, nearly gone in Day.
- D (Claude's). ai-sparkle filled in cobalt for New, 6px cobalt dot for Updated: both cobalt, the shape tells them apart.
- **Pick: D.** One colour means "changed" everywhere, and filled shapes hold at 12px where A's 1px outline sparkle and the grey Updated marks read faint or disabled.
- **Size: 12.** The 12px sparkle is about as tall as the capitals of 13px Inter; 14 stands above the text line. Dots are 6px at either size.
- Side effect if picked: the tag is 12px wide instead of about 54, so the sidebar could go back toward 240 (Part 1 widened it to 276 for the "Updated" word), and Segmented Control no longer truncates in the Library list.

## Tile tag placement
Each with option A's icon and with today's word pill, at rest and hovered.
- X. Top right inside the well, inset 8px.
- Y. After the name in the label row (today).
- **Pick: Y.** The mark stays next to the name, as in the sidebar, list and Cmd K, and it does not compete with the piece icon or fight the well's fill swap on hover. With the word pill, Y truncates Segmented Control; with an icon it fits.

## 87. Landing release bar
Bar alone at 1x and 2x, then the real landing at 1920 (shown at half size) and 390, Day and Night. Measured control heights: today 40/28/28; A, B, C all 28.
- A. No box: Open library and the search button side by side, 28px; 1.0 as a secondary Badge beside the António wordmark.
- B. One row in the box: 1.0 as a 28px secondary tag, then the two buttons, 6px padding all round (12px box corners = 6 + 6).
- C. No box: Open library and a search field ("Search pieces", ⌘K), 1.0 at the end of the credit line.
- **Pick: B.** It keeps the release reading as one object, as today, but fixes all three heights and the padding; A parks the version on the fixed wordmark, and C's wide field repeats the header search.

## 100. Badge less round
Every variant (Default, Secondary, Destructive, Outline, Ghost, Link, New, icon at the start, icon at the end) at 1x and 2x, then the Data Table status column.
- A. 4px corners, 8px text sides, 6px icon sides.
- B. 6px corners, 8px text sides, 6px icon sides.
- C. Full pill, today (10px and 4px), for comparison.
- **Pick: B.** 6px is António's control corner, so Badges sit with buttons and fields in the same row or table; 4px looks sharp beside them. 8 and 6px padding looked right, no other value suggested.

## Calls I made
- "Beside the page heading" in 87 A read as beside the António wordmark (the landing has no other heading).
- B's filled bell and D's filled sparkle are the iconmcp outlines with a fill added; iconmcp has no solid style. If D is picked, the filled sparkle gets vendored into icons.tsx that way.
- Marks carry role="img" and an aria-label (New, Updated) on the board, so screen readers would still hear them; the real change would keep that.
- C's search field is the outline Button styled like the site header's search (w-60), not a real input, since it only opens Cmd K.
- Hover states on the board are drawn still (the hover fill and arrow shown), not live.
- The Data Table on the board is the real piece with three Maré bookings and the demo's status cell.

## Skipped or uncertain
- Firefox and Safari not checked (a still board, Chromium only).
- The 1920 landing shots are shown at half size on the board; open the PNGs in screenshots/fix05/part2/ for full size.

## Icon swaps
None in the site. Board icons from iconmcp: ai-sparkle, fireworks, bell.

# Report: Fix 06, Rui's picks (85 D, tile Y, sidebar width, 100 B, 87)

Branch fix-05. `npx tsc --noEmit` and `npm run build` clean. Checked on `next start` at port 3270 (3210 and 3212 left alone), Chromium.
Sheets: screenshots/fix06/fix06-sheet-day.png and fix06-sheet-night.png (6466px each, no split). Scripts and raw results beside them: widths.py, checks.py, shoot.py, sheet.py, widths.json, checks.json, shoot.json. Screenshots are git-ignored, so on disk only.

## 85 D. New and Updated as a mark
- src/components/change-tag.tsx: New is the iconmcp ai-sparkle, filled (vendored as AiSparkleFilledIcon in icons.tsx, the outline path with fill added, as on the board), Updated a 6px dot, both `--cobalt` in a 12px box. Night uses the Night `--cobalt` (measured: Day lab(50.8 19.3 -77.0), Night lab(64.0 4.9 -53.4)).
- Each mark is `role="img"` with aria-label "New" or "Updated". Tooltip (the Tooltip piece) on hover (mouse or pen, not touch) or keyboard focus of its row: "New", or "Updated" plus the date from the data ("Updated 28 Nov", "Updated 27 Nov"). Rows are marked `data-change-row`: sidebar rows, Library list rows, grid tiles, Cmd K items.
- Same 30 day expiry, src/lib/changes.ts untouched.
- Everywhere the word showed: sidebars (68 marks on a Library page), Library list and grid (134 in the page), Cmd K (both the header and the landing palette).
- Badge `new` variant: nothing used it after this, so it is removed.
- Checked, Day and Night: hover a New row shows "New", an Updated row "Updated 28 Nov"; Tab onto a marked row shows its tooltip; reduced motion: tooltip still shows (fade only, as the Tooltip piece does).

## Tile tag: Y
The mark sits after the name in the tile's label row (that was already where the tag went; only the tag changed). The row keeps its 20px height.

## Sidebar width
Measured every row as its worst case, active (500, with its icon) with a 12px mark (widths.json):

| Section | Widest row | Needs |
|---|---|---|
| Library | Separator with label | 192.0px |
| Foundations | Day and Night | 155.6px |
| Motion | Springs (Slider and Switch) | 236.7px |

240 leaves 215px of row, so Springs would not fit. The smallest that fits all is **262px** (237px of row). Set in src/app/library/shell.tsx. Every widest row, active, is 28px tall with nothing cut, Day and Night.
Safety: the name sits in the TruncateLine piece, so a row that would wrap is cut with an ellipsis and shows its full name in a tooltip. None is cut today.
1180 and 1024: sidebar 262, no sideways scroll, no row taller than 28.

## 100 B. Badge corners
src/components/ui/badge.tsx: `rounded-md` (6px), text sides 8px, icon sides 6px; the pill comment replaced. Checked: Badge page (Default, Secondary, Destructive, Outline: 6px, 8px, 20 tall, no clipping), Data Table status column, Table, Description List, Split View (all 20 tall, nothing cut) and the Filter Bar chips (6px, 24 tall, nothing cut). The Motion stage badges move on a track and only took the corner change.

## 87. Landing
- src/app/page.tsx and src/components/landing/word-drum.tsx: the box, the 1.0 square and the old buttons are gone. The buttons are passed into the word drum and sit under it, left edge exactly on the drum's words (measured: 535.4 and 535.4 at 1440; 24 and 24 at 390).
- Explore library: primary, a real link to /library. Cmd click opens /library in a new tab and leaves the landing in place (checked).
- Search: outline, search icon, "Search", ⌘K Kbd at its right end (6px from the top and right inner edge). Opens the landing's palette, the same Cmd K palette as before.
- Size **lg (32px)** for both, 16px gap.
- Night: the Search border measures #353535, the Night `--border` (Day #eaeae9, `--border`). Primary in Night unchanged (#e2e2e1).
- Spacing: when the drum sits under the sentence (below lg, or when it wraps), the gap from the sentence to the drum's top faded word is 36px and from the drum's bottom faded word to the buttons is 36px (390 wide). From lg the drum shares the sentence's line, so the buttons sit at the same distance under its faded words: 4.3 lines under the active word, 47px below the mask's end. The fade ends above the buttons at every width checked.
- Above the fold: buttons end at 673 of 900 (1440 by 900) and 589 of 844 (390 by 844). At 1440 by 900, 1280 by 800 and 1920 by 1080 the whole landing fits one screen, credit included. The drum was not shortened, it was not needed.
- Credit: "Built by Rui Simoes with the António library, 1.0".
- Keyboard: Tab reaches Explore library, then Search; Enter on Search opens the palette. Reduced motion: only the active word shows, as before.

## Checks
- Every changed page 200 in Day and Night (landing, Library overview, pieces, Foundations, Motion). No console errors in the shot run. (The first check run used a wrong Motion URL, /motion/springs-slider-and-switch, which gave the only 404; the real page /motion/springs is 200.)
- ESLint on changed files: only the two existing findings (set-state-in-effect on the sidebar filter restore, aria-hidden on the list's hover mark).

## Calls I made
- Rui's landing screenshot of 28 Nov 15:06 is not on this Mac, so I built from the brief's description. Size lg (32px): at hero scale 28px read small beside the 32px type. Overrule to default (28) with one prop per button.
- From lg the drum shares the sentence's line, so "drum to buttons equals heading to drum" has no heading gap to copy; I used the same 4.3 lines as the stacked layout, so the buttons sit at one distance from the drum at every width.
- The buttons' row has no width of its own, so it never pushes the drum off the sentence's line; at 1180 it reaches about 20px into the column's right padding (still clear of the art).
- The lg bottom margin of the hero is 7.75rem smaller, so the credit stays on the first screen at 1440 by 900 now the buttons sit inside the hero.
- Tooltips open at once on row hover (the site's tooltip delay is 0). In Cmd K they follow the highlighted row, so arrowing onto a marked result shows its tooltip, and a marked first result shows it as the palette opens.
- Night border on the outline Search set with `dark:border-border` on the landing button only. `--input` and `--border` are the same value in Night today, so it looked the same before; this makes it hold if they ever differ.
- The Kbd in Search keeps its muted fill, so on the button's hover fill (also muted) it blends in, as in the header search.
- Truncation safety reuses TruncateLine, which also puts a cut name in the Tab order. Today no name is cut.

## Skipped or uncertain
- Rui's screenshot not found (see Calls).
- Safari and Firefox not checked this time (Chromium only).
- No frame strips: nothing new moves except the Tooltip piece's own drop in.

## Icon swaps
One added: AiSparkleFilledIcon (iconmcp ai-sparkle, with a fill added).

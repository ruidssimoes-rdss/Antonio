# Report: Fix 04, Library grid tile refresh and Badge optical edges

Branch fix-03. Production build and type-check clean. Checked on `next start` at port 3250 (3210 and 3212 left alone).
Sheets: screenshots/fix04/fix04-sheet-day.png and fix04-sheet-night.png (3200 by 3668 each). Scripts and raw results beside them: tiles.py, badges.py, sheet.py, tiles.json, badges-before.json, badges-after.json.

The Figma file could not be opened in this session (the Figma connector was not allowed), so the tile is built from the values written in the brief, not checked against the frames themselves.

## 1. The tile
One component, src/components/tile.tsx: `Tile` (href, name, optional tag, optional caption, and one slot for the well) and `TileIcon` (a piece's icon, 28px, the part that grows). The Library grid uses Tile with TileIcon and the New or Updated tag; Foundations and Motion use Tile with their still and caption. Batch 03 list F can put a miniature in the same slot.

- Structure: tile 1px border, 4px padding, 10px corners; well 150px tall, 1px border, 6px corners; label row 10px above, 10px sides, 6px below; caption under the name, 4px gap, same side padding.
- Rest: tile has no fill; well on --accent; icon 28; name 13/16 at 500 in --foreground; arrow hidden (opacity 0, room kept).
- Hover and keyboard focus: tile goes --accent, well goes --background, arrow fades in in --muted-foreground, icon scales to 36/28 (1.2857) from its centre. Keyboard focus also gets António's focus ring (the link's 1.5px outline, 10px corners).
- Real link: one link covers the whole tile (the pattern Foundations already used), so right click, Cmd click and tap work anywhere on it. Tab walks the tiles in order (checked: first three links on each overview).
- No layout shift: label position and tile size measured at rest and hovered, identical in all three grids, Day and Night.

### Token mapping
| Figma value | Where | Token |
|---|---|---|
| #eaeae9 | tile border, well border | --border |
| none | tile fill at rest | (no fill) |
| #f5f5f4 | well at rest, tile on hover | --accent |
| white | well on hover | --background (#fcfcfb, not pure white) |
| #353535 | name | --foreground |
| arrow colour | arrow | --muted-foreground |
| 0.75px border | both borders | 1px, António's only border width; no hairline token, none added |
| 10px, 6px corners | tile, well | rounded-[10px] (no 10px radius in the theme; 12 is the nearest), rounded-md (6px, theme) |

No raw hex anywhere in the change.

### Timings
| What | Duration | Curve |
|---|---|---|
| Tile and well fills | --duration-quick (150) | --ease-even |
| Arrow fade | --duration-quick (150) | --ease-even |
| Icon scale 28 to 36 | --duration-quick (150) | --ease-drum |
Leaving reverses on the same values. Frame strips were captured with transitions slowed 10x, so the middle frame shows the icon part grown and the fills part swapped. The values are the brief's starting point; I could only judge them from stills, not live.

### Night
Same tokens. Fill difference, tile against well: Day --accent #f5f5f4 vs --background #fcfcfb, ΔL* 2.4 (1.06:1); Night --accent #2b2b2b vs --background #1f1f1e, ΔL* 5.8 (1.17:1). The swap reads more clearly in Night than in Day, so no other token pair is suggested. Nothing in the tile is lighter than --foreground #e2e2e1, so it stays under the Night ceiling.

### Reduced motion and touch
- Reduced motion (emulated): fills and arrow still fade; icon scale stays 1 (measured).
- Touch (hover none, coarse pointer, emulated in Chromium): pointer over a tile leaves the rest look (measured fills and arrow); tap opened /library/action-bar.

## 2. Badge optical edges
src/components/ui/badge.tsx only: text sides `px-2` to `px-2.5` (8 to 10px), icon sides `pl-1.5`/`pr-1.5` to `pl-1`/`pr-1` (6 to 4px). No variant sets its own padding, so all of them, `new` included, follow from the base. Each text badge is 4px wider (Default 59.4 to 63.4).

Checked before and after, Day and Night:
- Sidebar rows with a tag (68): no clipping, row height 28, no name truncated.
- Cmd K results (70 tags): none clipped, all 20px tall.
- Data Table status column (10): none clipped.
- Badge page: four variants, none clipped.
- Library list: one more name now truncates beside its tag, Segmented Control (Message Scroller, Navigation Menu and Separator with label already did). The Fix 03 Part 2 alternative still stands: a cobalt dot instead of the word in the list only.
- Library grid tiles: no name truncated.
- Tags Input does not use Badge (its chips are its own), so it is unchanged.
- Filter Bar's chip is a Badge but sets its own padding (`pr-0.5 pl-2`, 24px tall, with a remove button at the end). Left as it is: it is a usage, not a variant, and it is not a 20px pill.
- No icon only or number only Badge with a fixed size exists, so none needed holding.

## Calls I made
- One link over the whole tile instead of the tile being the link, in all three grids: Foundations stills contain real buttons and inputs, which cannot sit inside a link. Screen readers hear the name only (the tag and caption are not in the link's name); before, the Library tile read "Accordion Updated".
- The label row is 20px tall (a tag's height), not 16, so names line up across a row whether or not a tile has a tag. Text-only rows therefore have 2px more above and below the name than Figma's 10 and 6.
- Grid gaps are 20px both ways (were 20 across, 32 down): with borders on the tiles, the old 32px rows looked loose. Revert is one class per grid.
- Stills in Foundations and Motion do not grow on hover; only a piece's icon does (the Motion overview says nothing moves on hover, and the brief has the stills keep their size).
- The even curve for fills and arrow (the brief named only the duration).
- 10px tile corner written as a one off value (`rounded-[10px]`) rather than a new radius token.

## Not matching the Figma values
- Borders 1px, not 0.75px (as briefed).
- Hover well is --background #fcfcfb, not white.
- Label row 20px tall (see Calls).
- The Figma frames themselves were not opened (see top).

## Checks
- `npx tsc --noEmit` and `npm run build` clean. ESLint on the changed files: only the existing Fix 03 warning (aria-hidden on a role none element in the Library list).
- /library, /foundations, /motion: 200 in Day and Night, no console errors. 99, 11 and 12 tiles.
- Keyboard, reduced motion, touch: see above.

## Worth knowing
- In Night, the Colour still's darkest swatch (990) almost disappears on the hovered well (#1f1f1e). It is the still's own drawing; not changed.

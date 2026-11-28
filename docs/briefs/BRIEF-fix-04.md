# Fix 04: Library grid tile refresh (Rui's design, 28 Nov 12:21)

## How this runs
One part, one headless session, after Fix 03 Part 6, on branch `fix-03` (not merged yet). Commit at the end with a plain message (no attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. Ports 3210 and 3212 hold stale servers; use another port and a production build.

## Read first
CLAUDE.md, src/app/globals.css, the top 20 lines of CHANGELOG.md, docs/briefs/BRIEF-fix-03.md ("Checks at the end of every part", "The Maré world"), docs/briefs/REPORT-fix03-part1.md (fluid hover) and part2.md (New and Updated tags on tiles).

## The tile
Rui designed it in Figma, Day only (rest node 147-73, hover node 147-87, file gllRfilaqkgvVeCmv8WoNx). Values below are his; the token each maps to is given.
- **Structure.** Outer tile: 4px padding, corner 10px, border. Inside: the preview well, 150px tall, corner 6px, border; then the label row: 10px gap above, 10px side padding, 6px bottom padding. Corners are concentric (10 = 6 + 4).
- **Rest.** Outer tile: no fill, border `--border` (#eaeae9). Well: fill `--accent` (#f5f5f4), border `--border`, the piece's icon 28px centred. Label: Inter Medium 13/16 in `--foreground` (#353535). No arrow.
- **Hover (and keyboard focus-visible, plus the focus ring).** Outer tile fills `--accent`, border unchanged. Well turns `--background` (white), border unchanged: tile and well swap fills. Icon grows from 28 to 36px. An arrow up right icon, 14px, from iconmcp, appears at the right end of the label row in `--muted-foreground`.
- **Motion.** Fill swap, icon scale and arrow fade on António's motion variables (fill and arrow on `--duration-quick`, icon on `--duration-quick` with `--ease-drum`; tune by eye and report). Icon grows by transform (scale from its centre), the arrow's room is always reserved: no layout shift. Leaving reverses. Reduced motion: fills and arrow fade, icon stays 28. Touch (`hover: none`): rest look only, tap opens.
- **Borders.** Figma draws 0.75px. António has no hairline token and every border is 1px; use the same border width as the rest of António, no new token, and say so in the report.
- **No raw hex.** Every colour is a token. If any value has no token, stop and list it in the report instead of inventing one.
- **Night.** Derived from the rules: same tokens, so Night takes `--accent`, `--background`, `--border`, `--foreground` Night values. Check the swap still reads (tile fill against well fill) in Night and that it stays under the Night ceiling; if the two Night fills are too close to tell apart, report the measured difference and the token pair you would use instead, do not change tokens.
- **The New and Updated tag** (Fix 03 Part 2) sits in the label row before the arrow's reserved room.
- **The tile stays a real link** (Fix 03 Part 1: right click and Cmd click work).
- **Batch 03 note:** list F later puts a quiet miniature of each piece in this same well in place of the icon. Build the well so its content is one slot.
- **Apply to** the Library grid, and the Foundations and Motion overview grids (those keep their caption under the label, inside the label row area, same side padding). Their stills replace the icon in the well and keep their size; the well height stays 150.

## Checks
Build and type-check clean; Library, Foundations and Motion overviews 200 in Day and Night with no console errors; keyboard (Tab through tiles: hover look plus focus ring); reduced motion; touch emulation. Sheet `screenshots/fix04/fix04-sheet-day.png` and `-night.png`: a row of three tiles at rest, one hovered, one focused, for each of the three grids; a frame strip of a hover (start, middle, settled). One CHANGELOG line. Report docs/briefs/REPORT-fix04.md with token mapping table, timings, Calls I made, anything not matching the Figma values.

## Also: Badge optical edges (Rui, 28 Nov 12:24)
Badge is António's only text pill (20px tall, 10px corners). Its round ends steal space from the text and push an icon off centre. In src/components/ui/badge.tsx only:
- Text side padding 8px to 10px (`px-2` to `px-2.5`): the pill's curve costs r × (1 − π/4) ≈ 2px.
- Icon side padding 6px to 4px (`has-data-[icon=inline-start]:pl-1.5` to `pl-1`, `inline-end:pr-1.5` to `pr-1`), so a 12px icon sits concentric with the round end: (20 − 12) ÷ 2 = 4.
- Every variant follows, the `new` tag from Fix 03 Part 2 included; if a variant sets its own padding, bring it in line and say so.
- Nothing else changes: no shared `--edge` variable, Button and the other 6px corner pieces stay as they are, icon only or number only badges keep their current look if they have a fixed size.
- Check the places badges sit for anything that now wraps or clips: sidebar rows and tiles with New or Updated, Cmd K results, Data Table status column, Tags Input, the Badge page. Sheet: a before and after strip of the Badge page variants, Day and Night, plus one sidebar row with a tag. Report the result in REPORT-fix04.md.
- Borders stay 1px (Rui confirmed: no hairline token for now).

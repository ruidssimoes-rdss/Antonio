# Report: Batch 14

Branch batch-14 (off batch-13), worktree /Volumes/Rui-Storage/Projects/Antonio-w14, 29 Nov 2026. One commit per part on top of the brief commit, then this report. Production build on port 3250, left running for Rui. Nothing pushed, merged or sent to a remote; the main folder (except its screenshots/batch14), other worktrees and ports 3210 to 3240 untouched. No new dependencies.

## Checks at the end
- `npm run check:merge -- 3250`: lint (ESLint and the rules check, 295 files) clean, type check clean, build clean (registry and API snapshot), blocks visual check: 44 shots match their baselines.
- API snapshot: one addition, `growFromTrigger` in use-genie.ts, plus Animated Icon's new name `"motion"` and its new export `AnimatedCopyCapture`. Nothing renamed or removed: `AnimatedCopyCheck`, `"motion-path"` and `MotionPathIcon` stay.
- Every route 200 in Day and Night with no console errors: 264 routes, 528 page loads, 0 problems (screenshots/batch14/routes-scan.txt).
- Reduced motion checked on every part (below).
- Each overlay piece opened in Day and Night at 1440 (Part 1).
- Gesture first and last frames against the static icon (Parts 3 and 4).

## Recon
Read CLAUDE.md, CHANGELOG.md, REPORT-batch11 and REPORT-batch13, the two Motion lab pages and the pieces the brief names. Floating surfaces that open from a trigger:
- On the Genie before this batch: Popover, Select, Combobox, Autocomplete, Dropdown Menu, Menubar (through Dropdown Menu).
- Built on those: Date Picker, Time Picker, Confirm Popover, Filter Bar (Popover); Tags Input (Combobox).
- Their own entrance: Hover Card (zoom 95 plus a 2px slide), Tooltip (a 4px drop), Context Menu (zoom 95 plus a slide), Popup (a fade, opens at the click point), Navigation Menu (its panel scales from 0.9 and resizes between items).

One thing read against CLAUDE.md, not against the brief: CLAUDE.md said popovers, selects and comboboxes pour out on the Genie, while the brief names them for A and keeps the Genie for menus only. The brief is explicit, so I went with it and updated CLAUDE.md's motion line.

## Part 1. Overlays grow from their trigger
One definition: `growFromTrigger` in use-genie.ts, the lab's A as classes:
- From 0.96 with a fade, 150 on the even curve, out in 100.
- Origin at the trigger (Base UI's --transform-origin).
- Each popup also passes the reduced motion scope, so reduced motion keeps the fade only.

Pieces moved to it:
- Popover, Select, Combobox and Autocomplete. They leave the Genie.
- Hover Card, Tooltip (the drop goes), Context Menu (its `menuMotion` is now A) and Popup.
- Date Picker, Time Picker, Confirm Popover, Filter Bar and Tags Input follow, since they open those pieces.

Navigation Menu does the same in transitions (start and end at 0.96 and transparent, opacity and scale 150 on the even curve, out 100), since its panel also resizes between items (still 300 on the drum curve).

Dropdown Menu and Menubar keep the Genie.

E16: Dialog and Alert Dialog (panel and scrim) open in 150; close stays 100.

Measured on every piece's Library preview, Day and Night: the `enter` animation runs 150 on the even curve, scale about 0.967 at 30ms, and no Genie shape. With reduced motion the scale stays 1 and only the fade runs.

The Motion pages say the same:
- Genie: menus only, its stage shows two Dropdown Menus.
- Tooltip: renamed Tooltip grow, slug unchanged.
- Timings: an Overlays row; the old Tooltip row is gone.
- Reduced motion: "Overlays growing".

Sheet: part1.png (Popover, Hover Card, Tooltip, Select and Dialog at 0, 40, 75, 110 and 150ms, Day and Night).

## Part 2. Toasts
The lab's A is now the Toast piece:
- It pours out of the bottom right corner, height and width on two critically damped springs (k 1296 and 676, no overshoot; 99.7 and 98.5 percent by 250ms, the animation runs to 1 percent, 300ms), fading in as it opens.
- The stack peel (H13) runs on the width spring as a linear() easing.
- A toast leaves in place, a 100 fade with a slight shrink; swiped, it still travels off the way it was swiped.
- Reduced motion: a fade.

Sheet: part2.png (0 to 300ms, then the stack and the fanned stack, Day and Night).

## Part 3. New Motion icon
iconmcp has neither "ring with center dot inside dashed outer ring" nor "dashed ring around circle dot" (both searches weak; the queries are logged there as requests). So I drew **MotionRingIcon** in icons.tsx on its 16 grid, with its 1px stroke and round caps:
- radio-button's ring (r 3) and a filled centre dot (r 1).
- circle-dotted's outer radius (5.75) as eight 22.5 degree arcs.

It replaces MotionPathIcon where it stands for Motion: the header's Motion tab (and the Animated icons page, demo and miniature). The Motion overview, the sidebars, both Cmd K palettes and the landing show no section icon, so there was nothing to swap there.

The gesture is Animated Icon name `"motion"`: the dashes turn one dash step, 45 degrees, 400 on the even curve; the ring and dot stay still.

Measured on the live icon, Day and Night, 14 and 28px: the first frame and the frame 1ms before the end each differ from the icon at rest by 0 pixels.

Against a copy of the static icon painted in a separate box, 28px is 0 pixels both themes and 14px is 0 in Day and 7 in Night. That remainder is the same at every frame, and the same kind of constant shows for Batch 11's untouched icons, so it comes from my test box, not the drawing.

Sheet: part3.png.

## Part 4. Copy Button: copy to capture
iconmcp has no "square inside capture corner brackets" (requested there). I composed **CopyCapturedIcon** from copy's front square and focus's four corners:
- The square is 7 across in the centre, its corner 1.647, copy's 2 scaled with it.
- At copy's full 8.5 it would sit 0.5px from the corners at 16px, so it moves and shrinks to 7.

The new `AnimatedCopyCapture`:
- The back square fades out (60 percent of the time) while the front square's own geometry moves to the centre and the corners draw in from a quarter of the way. 350 on the drum curve, between the 300 and 400 asked.
- The first version moved the square with a scale transform, which Chrome drew blurred; animating the square's x, y, size and corner keeps a crisp 1px edge.
- Back to rest after Copy Button's 1.5s, as a 100 crossfade.
- Reduced motion: a plain swap.

Measured, 16px icon, 2x pixels:
- Frame 0 equals the copy icon: 0 pixels differ.
- The last frame equals the settled copied icon: 0 pixels differ (Day; Night's settled shot was taken after the 1.5s revert had already fired, so its comparison is void, and its frames match Day's ink counts frame for frame).
- Ink in every frame, copying and back; no empty frame.
- The label still reads "Copy booking code" and the live region "Copied to the clipboard".

Copy Button uses it. So do Code Block's copy button and the Library code panel's Copy code (both swapped copy to tick). The Copy prompt buttons (workbench and blocks stage) keep their tick: their rest icon is the prompt icon, not copy.

Sheet: part4.png.

## Part 5. Animated Icon live
- Header tabs: Library, Foundations, Motion and Blocks are Animated Icons. Measured: one hover or keyboard focus starts the gesture once (Blocks runs four tile animations); reduced motion starts none.
- Copy Button and the other copy swaps use Part 4.
- The rule is in CLAUDE.md under Motion. /motion/animated-icons is the rule page:
  - the tab icons at 14 and 28 beside their static icons;
  - the real Copy Button;
  - Allowed and Not allowed as the brief lists them;
  - a line saying what is live.
- Animated Icon's Library entry and Motion entry no longer say "lab".
- **Tiles and empty states: left still.** No gestures exist for their icons yet.

Sheet: part5.png.

## Part 6. Rule pages
/motion/overlay-entrances shows the rule on the real pieces:
- Popover, Hover Card, Tooltip and Select growing from their trigger.
- The Dialog at 150 beside them.
- The Toast piece (Send one, Send three).

B, C and the slide up toast are gone. Checked live in Day and Night, with and without reduced motion: each opens at 150 from about 0.96, or fades only with reduced motion, with no errors.

Both Motion pages are marked Updated and their Batch 11 New marks cleared. The lab files keep their names (overlay-lab.tsx, icon-lab.tsx).

## Part 7. Mark tooltips
Fixed in ChangeTag (src/components/change-tag.tsx), so every list that shows a mark gets it:
- **Only the mark opens it.** A 16 by 16 box around the dot or sparkle, read from the row as the pointer moves. In a tile the tile's one link lies over the mark, so a hover on the mark element alone would never fire there; reading the pointer from the row works in every list. The mark itself lets the pointer through.
- **Above the mark.** In the section sidebars it opens above the mark with its end at the row's end, 10px past the mark. It flips below only without room above, and is kept off the ticks and inside the sidebar.
- **The pointer passes through it.** The tooltip takes no pointer and no selection, and is not hoverable.
- **It opens at once**, as the site's other tooltips (the provider's delay is 0), with the Part 1 entrance.

Walked at 1440, Day and Night, 2px steps along three marked rows in the Motion sidebar (Curves and timings, Genie, Day and Night) and three in the Library sidebar, which scrolls and shows ticks (Overview, Action Bar, Alert). At every step:
- The point is in the row and the cursor is the hand.
- The pointer is never on the tooltip, and the row's hover fill stays on.
- The tooltip never covers the row's name.
- It opens only within 8px of the mark.

It sits inside the sidebar and ends at the row's end: 248 of 262 in Motion; 232 in the Library, clear of the ticks from 244. A click on the mark opens the row's page.

The Library grid and list, the Blocks grid and both Cmd K palettes: closed on the row, open on the mark. In the palettes the cursor is the arrow on the mark, as on the rest of their rows, which are not links.

Sheet: part7.png (the Genie row, pointer on the name, the empty middle and the mark; a red ring marks the pointer).

## ICONMCP placeholders
- `MotionRingIcon` (src/components/icons.tsx): `// ICONMCP: swap for the library icon when it ships`.
- `CopyCapturedIcon` (src/components/icons.tsx): the same comment.

Their drawings are repeated path for path in animated-icon.tsx, so a swap there too.

## Baselines refreshed
None. All 44 block shots match: no block shows an open overlay, a toast, a header or a Copy Button.

## Marks
Updated (29 Nov, release 0.1.0), replacing earlier entries for the same pages:
- Popover, Hover Card, Tooltip, Select, Combobox, Autocomplete, Context Menu, Popup, Navigation Menu, Date Picker, Time Picker, Confirm Popover, Filter Bar, Tags Input, Dialog, Alert Dialog, Toast, Animated Icon, Copy Button and Code Block.
- The Motion pages Genie, Tooltip grow, Curves and timings, Reduced motion, Overlay entrances and Animated icons.

Pieces that only show a tooltip or a select inside (App Shell, Chart, Data Table, Sidebar, Toolbar, Truncate and others) are not marked: their own look does not change.

## Calls I made
1. Popover, Select, Combobox and Autocomplete leave the Genie for A, as the brief lists them. The Genie stays for Dropdown Menu and Menubar only, and CLAUDE.md now says so.
2. Context Menu, Popup and Navigation Menu also take A, as "any other piece the recon lists". Navigation Menu's panel still resizes between items on its 300 drum curve.
3. Dialog's scrim opens in 150 with the panel, so they arrive together.
4. Toast leaves in place (the lab's A) rather than sliding down; swipes still travel.
5. The Motion page slug tooltip-drop-in stays (links keep working); its name is Tooltip grow.
6. Copied icon: the square shrinks to 7 as it moves to the centre (Part 4), and the swap runs 350.
7. Code Block's copy button and the code panel's Copy code also turn copy to capture ("Copy Button everywhere"). The Copy prompt buttons keep their tick.
8. Mark tooltip: keyboard focus on a row still shows its mark's tooltip, since the keyboard cannot rest on a mark. A Cmd K row highlighted by the pointer no longer opens it, which keeps "never the rest of the row".
9. Commits per part: Parts 3, 4 and 5 were built together and checked with one build, then committed as three commits by file content.

## Found, not fixed
- `npm run check:merge` does not exit after "all clean": the site it starts keeps its process alive, so it sits there until stopped. It also type checks before the build, so on a cleared `.next` it fails on Next's generated types (Batch 13's note). I ran one clean build, then the check.
- The 30 day window and release rule for marks are unchanged; package.json is still 0.1.0.

## Screenshots
Sheets in screenshots/batch14 (worktree, gitignored), copied to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch14:
- part1.png, part2.png, part3.png, part4.png, part5.png, part7.png
- routes-scan.txt
- shots/ and frames/, with the scripts that made them

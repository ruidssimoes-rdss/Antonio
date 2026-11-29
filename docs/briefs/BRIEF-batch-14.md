# Batch 14: Rui's motion picks roll out (overlays A, toasts A, Animated Icon, E16)

## Goal
The two Batch 11 labs become the site's real behaviour, with Rui's picks and his two icon changes. After this, the branch is ready for one merge.

## How this runs
One headless session on branch `batch-14`, made off `batch-13`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w14. Use port 3250 and a production build (clear `.next` before each build: Batch 11 found a stale cache). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3240. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. No personal pronouns in site copy. `npm run check:merge` must pass at the end; refresh a block's baseline only when this batch changes it on purpose, in the same commit, and say why. Pieces keep their props (add, never rename or remove). Icons only from iconmcp (mcp__iconmcp). Every piece and page this batch changes gets an `updated` mark in src/lib/marks.ts.

## 0. Recon (read only)
Read CLAUDE.md, CHANGELOG.md, docs/briefs/REPORT-batch11.md and REPORT-batch13.md, src/app/motion (overlay-entrances and animated-icons pages), src/components/ui/animated-icon.tsx, copy-button.tsx, popover.tsx, hover-card.tsx, tooltip.tsx, select.tsx, combobox.tsx, dialog.tsx, alert-dialog.tsx, toast.tsx, src/hooks (use-genie), src/components/site-header-bar.tsx, src/components/icons.tsx. List every piece that opens a floating surface from a trigger. Continue unless something contradicts this brief; then stop and report.

## Part 1. Overlay entrances, option A, everywhere
Every floating surface that opens from a trigger grows from it: scale from 0.96 plus a fade, 150 on --ease-even, exit 100, transform origin at the trigger. That covers Popover, Hover Card, Tooltip, Select, Combobox, Date Picker, Time Picker, Confirm Popover, Autocomplete and any other piece the recon lists. Menus that already use the Genie keep it (same family). Reduced motion: the fade only. One shared definition (a utility or the use-genie hook), not a copy per piece.
**E16:** Dialog and Alert Dialog open in 150 (close stays 100).

## Part 2. Toasts, option A
Toast enters as option A from the lab: a small Genie out of the bottom right corner on the critically damped springs, no overshoot, settled by about 250. The stack peel (H13) uses the same spring. Reduced motion: a fade.

## Part 3. New Motion icon
Replace the Motion section's icon (today MotionPathIcon) everywhere it stands for Motion (header tab, Motion overview, sidebars, Cmd K, the landing): a ring with a centre dot, inside an outer ring of eight short dashes. First search iconmcp ("ring with center dot inside dashed outer ring", "dashed ring around circle dot"); Rui has requested it there, so use it if it exists. If it does not exist yet, draw it on iconmcp's 16 grid with iconmcp's stroke and caps (build it from the shapes of `radio-button` and `circle-dotted`), add a comment `// ICONMCP: swap for the library icon when it ships`, and list it in the report.
Its gesture: the outer dashes turn once by one dash step (45 degrees), 400 on --ease-even, so the last frame is the static icon exactly. The inner ring and dot stay still.

## Part 4. Copy Button: copy to capture
Copy Button's result swap changes from copy to check into copy to capture. Rest: today's copy icon (two squares). On copy: the back square fades out while the front square moves to the centre, and four corner brackets draw in around it, like a capture frame (the corners from iconmcp's `focus` icon). 300 to 400 on the drum curve, no empty frame at any point (the Batch 11 swap had a blank first frame; that goes). The end frame is the new "copied" icon: one square inside capture corners. Search iconmcp first ("square inside capture corner brackets"); Rui has requested it, so use it if it exists, otherwise compose it from `copy`'s square and `focus`'s corners with the same `// ICONMCP:` comment. The accessible label still says the text was copied. Reverts to rest after its existing delay, with a 100 fade.

## Part 5. Animated Icon live, within the rule
- Header tab icons: Library, Foundations, Motion (the new gesture), Blocks play their gesture once on hover or focus of their tab.
- Copy Button everywhere uses Part 4.
- Write the rule into CLAUDE.md under Motion, and turn /motion/animated-icons from a proposal into the rule page (allowed: header tabs; tiles when they wake, the play replacing the grow; empty states only after an action; result swaps; loading stays the Spinner. Not allowed: sidebar and nav rows, icons inside buttons, inputs, menus and tables except a result swap, status and alert icons, anything that loops).
- Tiles and empty states: no gestures exist for their icons yet, so leave them; say so in the report.

## Part 6. The lab pages become rule pages
/motion/overlay-entrances shows the rule as built (A, with Dialog at 150 beside it) and drops options B and C. The toast section shows A only. Mark both pages `updated`.

## Part 7. New and Updated mark tooltips (Rui's recording, 29 Nov 12:45)
In the section sidebars the mark's tooltip ("Updated 29 Nov", "New") misbehaves: it opens when the pointer is anywhere over the right half of the row, not just the mark; it covers the row's name ("Day and Nigh"); the pointer can land on the tooltip itself, where it turns into a text cursor, the row's hover fill blinks off, and the row cannot be clicked there. Fix in the shared mark piece (src/components/change-tag.tsx or wherever ChangeTag lives), so the section sidebars, the Library list and grid, the Blocks grid and both Cmd K palettes all get it:
- Only the mark itself opens the tooltip (its own small hit area, at least 16 by 16 around the dot or sparkle), never the rest of the row.
- The tooltip opens above the mark, never over the row's name or the scroll ticks, and stays inside the sidebar.
- The tooltip lets the pointer pass through (no hover, no text cursor, no click of its own), so the row keeps its hover fill and stays clickable everywhere.
- The pointer is the hand over the whole row, the mark included.
- Short open delay, as the site's other tooltips; it uses the Part 1 entrance.
Check at 1440 in Day and Night by moving the pointer slowly along three marked rows: no blink, no text cursor, the name never covered.

## Do NOT
- No new dependencies. No look changes outside the parts above. No push, merge or remote. Do not touch the main folder, other worktrees or ports 3210 to 3240.

## Checks
`npm run check:merge` clean (lint, type check, build, visual check). Every route 200 in Day and Night with no console errors. Reduced motion checked on every part. Each overlay piece opened once in Day and Night at 1440. Each gesture's first and last frames match the static icon to the pixel.

## Screenshots (/Volumes/Rui-Storage/Projects/Antonio/screenshots/batch14)
part1 (frames of four pieces opening), part2 (toast frames), part3 (the Motion icon static and its gesture at 14 and 28), part4 (copy to capture frames), part5 (header tabs), part7 (a marked sidebar row: pointer on the name, on the empty middle, on the mark). Copy the sheets into that folder in the main project, not only the worktree.

## Report
docs/briefs/REPORT-batch14.md: each part, the pieces touched, anything skipped and why, any `// ICONMCP:` placeholders, baselines refreshed and why, Calls I made. CHANGELOG lines dated the day of the run. When done, leave a production server of this branch running on port 3250 for Rui.

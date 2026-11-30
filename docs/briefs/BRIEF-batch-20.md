# Batch 20: third Foundations audit (report only) and Rui's decision sheet

## Goal
After Batches 11 to 19, check that everything still follows António's foundations, and give Rui one decision sheet in plain words, the way claude/LOOKS-for-Rui.md did this morning. **Report only: no code changes.**

## How this runs
One headless session on branch `batch-20`, made off `batch-18`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w20. Use port 3310 and a production build. Commit only the report files. Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3300. No em or en dashes. Plain words: Rui is not a developer.

## 0. Recon
Read CLAUDE.md (every rule in it), docs/briefs/AUDIT-batch06.md, AUDIT-batch10.md, LOOKS-for-Rui.md, and the reports for Batches 11 to 19.

## The audit
Against every rule in CLAUDE.md and the Foundations pages, across every piece, block, page and the served text:
- Colour: tokens only, contrast (text 4.5, parts of controls 3), Day and Night, no pure black, the hover per surface rule, the brand layer.
- Type: the scale, weights, Inter and Geist Mono only where allowed.
- Radius and size: the radius steps, the size tokens from Batch 18 (anything new in brackets), concentric corners.
- Motion: the timing steps, the curves, the named exceptions, reduced motion, the overlay entrance, the Animated Icon rule, nothing on page load except the drum.
- Copy: no outside names outside /credits, no personal pronouns, Maré world, no em or en dashes.
- Blocks: the four habits (the build checks plus a read of each block).
- Code: unused exports, duplicate helpers, anything checked two ways.
Measure, do not guess (contrast numbers, timings read from the code, pixel positions where alignment is claimed).

## Output
- docs/briefs/AUDIT-batch20.md: every finding, numbered, with where, what rule, the measurement.
- docs/briefs/LOOKS-for-Rui-2.md: the decision sheet, the same shape as LOOKS-for-Rui.md: Part 1 "Safe yes" (no visible change or only makes a rule true) and Part 2 "Your eye" (changes a look or a motion), each item with what it is, a link on localhost:3310, what changes if fixed, and Claude's pick with one line of why. Grouped Contrast, Colour, Radius and size, Motion, Type, Copy, Code. A count at the end.
- Also copy LOOKS-for-Rui-2.md to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch20/ so it can be read without the worktree.

## Do NOT
- No code changes. No push, merge or remote.

## Report
When done, leave a production server of this branch running on port 3310 so every link in the sheet opens.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3310 > /tmp/w20-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3310/ answers (give up after 5 minutes and say so in the report), then stop.

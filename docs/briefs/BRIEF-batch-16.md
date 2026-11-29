# Batch 16: Safari and Firefox (sheet items 105 and 106)

## Goal
Every page of António works and looks right in Safari's engine (WebKit) and Firefox, not only Chromium. Plain bugs are fixed; anything that is a taste call is listed for Rui, not changed.

## How this runs
One headless session on branch `batch-16`, made off `batch-15`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w16. Use port 3270 and a production build (clear `.next` before each build). Commit per fix with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3260. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. `npm run check:merge -- 3270` must pass at the end (build once first). Fixes go in pieces or tokens, never in a block. Props are added, never renamed or removed. No new runtime dependencies; installing Playwright's WebKit and Firefox browsers (`npx playwright install webkit firefox`) is allowed. Every piece this batch changes gets an `updated` mark.

## 0. Recon
Read CLAUDE.md, CHANGELOG.md and the reports for Batches 11, 13, 14 and 15. Install the two browser engines. Continue unless something contradicts this brief.

## Part 1. Sweep
With Playwright in WebKit and Firefox, at 1440 and 390, Day and Night: load every route (the same list the route scan uses), record console errors, failed requests and layout overflow (anything wider than the window). Screenshot each route and compare with Chromium; list routes that differ beyond a small threshold.

## Part 2. Interactions
In both engines, walk the things most likely to break: page transitions; Select, Combobox, Date Picker, Popover, Tooltip, Hover Card and Menu opening (the Batch 14 entrance); Dialog, Sheet, Drawer; Toast stack and peel; Textarea that grows; Slider, Switch, Slide to Confirm and Hold to Confirm with pointer and keyboard; Toolbar dock; Search expands; the header move between overview and piece pages; the sidebar fold (Batch 15); the Animated Icon gestures and Copy Button capture; Day and Night reveal; Cmd K; reduced motion on.

## Part 3. Fix
Fix every plain bug found (broken, overflowing, misplaced, erroring, unreadable). A difference that is only taste (a font renders a hair different, a shadow softer) is listed, not changed.

## Do NOT
- No look changes beyond the fixes. No push, merge or remote. Do not touch other worktrees or ports 3210 to 3260.

## Checks
check:merge clean. After the fixes, the sweep runs clean in all three engines.

## Screenshots (/Volumes/Rui-Storage/Projects/Antonio/screenshots/batch16, in the main project's folder)
A before and after sheet per fix, WebKit and Firefox beside Chromium.

## Report
docs/briefs/REPORT-batch16.md: per engine, what broke and how it was fixed; the taste list for Rui; anything not fixable in the browser's engine and why. CHANGELOG lines dated the day of the run. When done, leave a production server of this branch running on port 3270.

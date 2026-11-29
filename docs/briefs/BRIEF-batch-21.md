# Batch 21: Round 1 fixes (Rui's answers on Batches 14 and 15)

## Goal
Fixes from Rui's Round 1 review and his Batch 16 answers, plus two loose ends. Nothing else changes.

## How this runs
One headless session on branch `batch-21`, made off `batch-1619`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w21. Use port 3320 and a production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3310. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3320` must pass at the end (build once first). Props are added, never renamed or removed, with one stated exception in Part 3. No new dependencies. Icons from iconmcp only.

## 0. Recon
Read CLAUDE.md, CHANGELOG.md, docs/briefs/REPORT-batch14.md, REPORT-batch15.md and the reports of 16, 17 and 19 if present. Read src/components/ui/toast.tsx, sidebar.tsx, app-shell.tsx, popup.tsx, the "Sidebar fold" rules in globals.css, and the Phone section of /library/app-shell.

## Part 1. Toasts slide back out (Rui: 14.2)
Today a toast that times out or is closed fades in place with a slight shrink. Change it: it slides back out to the right, off the window edge, the way a bottom right toast reads as leaving, fading over the last part of the travel. Use the site's existing curve and duration tokens (pick the pair the Motion pages already use for something leaving; say which in the report). Swiped toasts keep travelling the way they were swiped. The stack closes the gap as it does now. Reduced motion: a fade only. Update the Toast Library entry, /motion/overlay-entrances and the Curves and timings row if it names the toast exit. Shoot the exit at 0, 50, 100, 150, 200ms and the end, Day and Night.

## Part 2. Folded rail tooltips sit on the icon (Rui: 15.2, a bug)
In the folded rail the tooltip anchors to the full width row (rows keep their open width under the clip since Batch 15), so "Overview" opens hundreds of pixels right of its icon, out in the page. Fix it in the Sidebar piece so every folding sidebar gets it: the tooltip anchors to the visible square round the icon (28 for a row, 40 for a large row), opens to its right with the site's usual tooltip gap, centred on it vertically. Covers nav rows, the account row and any other rail row with a tooltip, in App Shell, its four blocks and the "Folds to icons" sidebar on /library/sidebar. Open, the rows show no tooltip, as today. Measure at 1440, Day and Night: for every folded row, the tooltip's left edge minus the square's right edge equals the gap, and their vertical centres match within 1px.

## Part 3. Phone default is C, the switcher (Rui: 15.1)
- App Shell's `phoneLayout` defaults to the switcher below 768, so every App Shell and all four App Shell blocks use it on phone. "drawer" (A) stays as an option.
- Remove "tabs" (B) entirely: code, type member, demo, lab frames, docs. This is the one allowed removal: `phoneLayout` has never been on main, so nothing outside depends on it. Note it in the report and CHANGELOG.
- The switcher's title must read as a button: a chevron after the page name (iconmcp), 44 tap target, the pressed and hover states of the site.
- If the sidebar has group titles, the switcher list shows them as Popup group labels in the same order, so a grouped app keeps its structure on phone.
- Account stays the 44 avatar button at the end of the top bar. Safe areas as in Batch 15.
- The Phone section at the foot of /library/app-shell shows C (the default) and A, Day and Night, and says C is the default.
- The 390 block shots change: refresh those baselines and list every refreshed shot. The 1440 shots must not change.
- Check at 390, Day and Night, reduced motion on and off: no control under 44 in the shell, nothing off screen, the switcher and account menu open, no console errors.

## Part 4. Placeholder icons
Search iconmcp again for the Motion ring (ring with centre dot inside a dashed outer ring) and for copy capture (square inside capture corner brackets). If either now exists, swap it in icons.tsx and in animated-icon.tsx and re check the gesture's first and last frames against the static icon (0 pixels). If not, leave the `// ICONMCP:` placeholders and say so.

## Part 5. Loose ends
1. An unknown /library/<slug> (and any other unknown slug route) answers 404 with the site's not found page, not 200.
2. `npm run check:merge` exits with code 0 after "all clean" (and non zero on any failure), and builds before it type checks so it works on a cleared .next.

## Part 6. Batch 16 answers (Rui, Round 2)
1. Toolbar demo at 390: one line that scrolls sideways in its row, not two lines. No stray separator at a line end.
2. Combobox with no width set gets the same default width as Select's trigger, so both are the same in every engine. Say the width in the report.
3. Charts do not draw in on page load (CLAUDE.md: nothing moves on page load). They still animate when their data changes. Reduced motion: no animation at all.
4. Message Scroller at 390 on its piece page stops 22px short of the end in every engine. Find why; if it is a bug, fix it in the piece and measure 0px short in Chromium, WebKit and Firefox (Batch 16's scripts in screenshots/batch16 show how).

## Part 7. Batch 17 answers (Rui, 29 Nov)
1. Feature grid, Pictures state: keep the icon placeholders for 1.0. No change.
2. Pricing: prices one size up, to the display step (32), in the Pricing block only. Stat Card stays at 24. Use the smallest change the blocks rule allows (if blocks may not carry type classes, add a size option to Text's figure look) and say in the report which you used. All three prices still line up in Monthly and Yearly, at 1440 and 390.
3. Footer at desktop: the column names and the top of the Brand Mark share one top line. Measure it: 0px apart.
4. Steps: keep the outline mark. No change.

## Part 8. Rui's merged-build review (29 Nov, late)
1. Stepper, plain look: no circles. The step marks take the Slider's rectangular step style (read how Slider draws its steps and use the same shape, radius, size and tokens). Plain look only; the default look is unchanged. Refresh the Steps block's baselines.
2. Scroll Progress: on its piece page the demo reads too narrow and looks broken at 1440. Give the demo the same width as the other demos on piece pages and check it at 1440 and 390.
3. Search (the Command palette under the cursor key and K): blocks are not in the index (typing "pricing" finds nothing). Add every block page to the index, the same way pieces are listed, and check Foundations and Motion pages are there too. Also the empty state ("Nothing matches that") is cut off: its text is clipped under the list area. The empty state shows in full, centred, with no clipping, Day and Night, 1440 and 390.

## Do NOT
- No other visible change. No new pieces. No push, merge or remote. Do not touch Batch 18's size work (it runs after this one, off this branch).

## Checks
check:merge clean. Every route 200 in Day and Night with no console errors (the route scan), except the deliberate 404s. Blocks visual check: only the listed 390 shots and the Pricing, Footer and Steps shots changed.

## Report
docs/briefs/REPORT-batch21.md: each part, what changed, the measurements, the refreshed baselines, the iconmcp result. CHANGELOG lines dated the day of the run. Marks: Updated for Toast, Sidebar, App Shell, the four App Shell blocks, Pricing, Footer, Steps, Stepper, Scroll Progress and the Motion pages touched. When done, leave a production server of this branch running on port 3320.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3320 > /tmp/w21-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3320/ answers (give up after 5 minutes and say so in the report), then stop.

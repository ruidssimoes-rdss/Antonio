# Batch 04: eight new pieces and extensions (Rui's list H)

## How this runs
One headless session on branch `batch-04` (made off main at c571cad) in the worktree /Volumes/Rui-Storage/Projects/Antonio-wt. Batch 03 runs at the same time in /Volumes/Rui-Storage/Projects/Antonio on branch batch-03, changing site files (header lab, Library overview, tiles, workbench, Motion list). To keep the two merging cleanly: touch only src/components/ui (new files plus search-input.tsx, toast.tsx, meter.tsx and select.tsx where needed), src/components/icons.tsx, src/app/library/demos (new files plus the search-input and toast demos), src/app/library/pieces.tsx (new entries and edits to the Search Input, Toast and Meter entries), CHANGELOG.md and the report. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. Use port 3230 and a production build (ports 3210, 3212 and 3220 are taken). No em or en dashes. Example content stays in the Maré world (a Lisbon app that books surf lessons; António Ferreira is Head of Product). No personal pronouns in piece copy. Save screenshot sheets to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch04/ (absolute path, via Bash).

## Read first
CLAUDE.md, src/app/globals.css, top 10 lines of CHANGELOG.md, docs/briefs/REPORT-fix07.md, src/app/library/pieces.tsx (the Piece type and three entries: Meter, Search Input, Toast), src/components/ui/meter.tsx, search-input.tsx, toast.tsx, select.tsx, slider.tsx, switch.tsx, use-reduced-motion.ts, use-genie.ts, stage-theme.ts.

## Rules for every piece
- Built from existing António pieces, tokens and motion variables. No new colours, sizes, radii or durations. Controls 28 high unless the piece is a large surface.
- Each new piece: a ui file, a demo file, a pieces.tsx entry (name, group, added date of the run, iconmcp icon vendored in icons.tsx, description, code, use lines), Day and Night, keyboard, screen reader labels, reduced motion, touch.
- Portalled parts read the stage theme (stage-theme.ts) like the rest.
- No Library miniature (Batch 03 adds those later); the tile falls back to the icon.

## 0. Recon (read-only)
Report first: how Select places the current item under the trigger (alignItemWithTrigger), whether the Base UI toast already supports a stacked and expanded state, how Meter draws its fill and tones, how Search Input is built, and which motion variables and springs exist.

## Part 1. Small new pieces
1. **Rolling Counter** (Display, Rui's H7). A number whose digits roll like an odometer when the value changes: each digit column slides to its new digit on the drum curve, 300; only changed digits move; formats with Intl (thousands, currency, percent); tabular numbers; screen readers get the final value once (aria-live polite). Reduced motion: the number swaps with a fade. Demo: Maré bookings today ticking up, and a price in euros.
2. **Image Compare** (Display, Rui's H9). Two images, before and after, with a handle to drag between them (pointer, touch, Arrow keys 5 percent, Home and End). Horizontal by default, vertical option. Labels in the corners. The handle is the Slider thumb look. Images in the demo are drawn in code (SVG or gradients), no remote images.
3. **Slide to Confirm** (Actions, Rui's H8 with Hold to Confirm). A track with a thumb the user drags to the end to confirm a risky action (for example "Slide to cancel the lesson"). Lets go short of the end: springs back (Slider spring). Reaching the end: confirms, track fills, label changes to the done text. Keyboard: Enter or Space then Arrow Right moves it; reaching the end confirms. Danger tone option.
4. **Hold to Confirm** (Actions, Rui's H8 with Slide to Confirm). A button that confirms only after being held (1.2s default): a fill sweeps across while held, lets go early and it drains back on the even curve. Keyboard: hold Space or Enter. Danger tone for delete. Screen readers: the label says "Hold to delete booking". Reduced motion: fill without the sweep motion, a plain progress.

## Part 2. Bigger new pieces
5. **Context Meter** (Conversation, Rui's H6). How full an AI context window is, built on Meter: one bar with segments in neutral steps (System, Files, History, Free), a used and total readout ("84k of 200k"), warning and danger tones at the Meter's thresholds, and a compact ring form for a toolbar with a tooltip carrying the breakdown. Demo: an agent session in the Maré team.
6. **Popup** (Inputs, Rui's H2). A short list that opens around the pointer with the current choice right under it, for picking a value in place (a table cell, a word in a sentence). Use Select's own machinery where recon shows it already lands the current item on the trigger; Popup's difference is that it anchors at the click point. Genie off for Popup (it opens in place); fade only. Keyboard: opens from Enter, Space or Arrow keys on the trigger with the current item focused. Demo: lesson level in a Maré booking row (Beginner, Improver, Intermediate, Advanced).
7. **Prompt Box** (Conversation, Rui's H5). A composer for an AI chat: a textarea that grows (like Textarea), attach and model slots on the left, Send (and Stop while running) on the right, Enter sends and Shift Enter breaks a line. Above it a tray that says what the model is doing, one line at a time ("Reading 3 files", "Searching bookings", "Writing"), with the Dots spinner, a step count and a disclosure for the full list of steps; the tray collapses when idle. Demo: a scripted run in the Maré world that plays when Send is pressed.

## Part 3. Extensions to existing pieces
8. **Search Input: expands** (Rui's H12). New variant: a 28 square icon button that opens into the full field on click or focus (width grows on the even curve, 150, the field takes focus), closes back to the icon on Esc or blur when empty. Reduced motion: no width animation. Update its entry, demo and code.
9. **Toast: stack peels apart** (Rui's H13). Several toasts stack as a deck (each one lower slightly smaller and offset); hovering or focusing the stack fans them out into a list with gaps, on the drum curve; leaving folds them back. If recon shows Base UI toast already has this, wire and tune it; otherwise build it on its data attributes. Reduced motion: no fan motion, the expanded list shows at once. Update its entry and demo with a "Send three" button.
10. **Toolbar dock magnify** (Rui's H11) is already built (Fix 03 Part 4). Check only, list it in the report.

## Do NOT
- No new dependencies. No edits outside the files listed in How this runs. No changes to motion variables, the Genie on other pieces, or hover colours.
- No push, merge or remote.

## Checks
Build, type-check and lint clean. Every new and changed piece page 200 in Day and Night, no console errors. Keyboard and screen reader labels per piece. Reduced motion pass per piece. Touch check at 390. Sheets in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch04/ (split above 8000px), labelled:
- batch04-pieces-1.png: Rolling Counter (before, mid roll, after), Image Compare (three handle spots), Slide to Confirm (rest, half, done), Hold to Confirm (rest, half, done), Day and Night.
- batch04-pieces-2.png: Context Meter (calm, warning, danger, ring with tooltip), Popup (closed, open with the current choice under the pointer), Prompt Box (idle, running with tray open, done), Day and Night.
- batch04-extensions.png: Search Input closed, opening, open; Toast stack folded and fanned; Day and Night.
CHANGELOG lines dated the day of the run, one per part. Report docs/briefs/REPORT-batch04.md: recon, each piece with its file, what it reuses, its keyboard, Calls I made.

## Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Odometer digits jitter in width | Proportional figures | tabular-nums on the counter |
| Slide thumb jumps on touch start | Pointer offset not kept | Keep the grab offset from pointerdown |
| Hold fill keeps going after release | Animation not cancelled | Drive it from state, drain on release |
| Popup opens at the trigger edge | Anchored to the element | Anchor to the click point (virtual element) |
| Prompt Box tray pushes the page | Tray height animates in flow | Animate a wrapper's height, keep the field fixed |

# Report: Batch 04, eight new pieces and extensions

**H numbers** (Rui's list H, added 29 Nov 2026 in Batch 13): H2 Popup, H5 Prompt Box, H6 Context Meter, H7 Rolling Counter, H8 Slide to Confirm and Hold to Confirm (one item, two pieces), H9 Image Compare; H11 Toolbar dock magnify, H12 Search expands, H13 Toast stack peels.

Branch batch-04, three commits (one per part) plus this report. `npx tsc --noEmit`, `npm run build` and ESLint on every changed file clean. Checked on `next start` at port 3230, Chromium, on the piece preview pages (the demo alone in the site theme).
Sheets: /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch04/batch04-pieces-1.png, batch04-pieces-2.png, batch04-extensions.png (none above 8000px, so no splits). Scripts and raw results beside them: shoot.py and shoot.json (behaviour and shots, Day and Night), reduced-touch.py and reduced-touch.json (reduced motion and touch at 390), sheet.py.

## 0. Recon
- **Select and alignItemWithTrigger.** Base UI Select lines the current item up with the trigger in SelectPopup: it measures the trigger box and the Value element, then sets the positioner's left, height and scroll so the selected row's text sits on the value text. It reads the trigger element directly; the Positioner's `anchor` prop is ignored in that mode. It turns itself off for touch, near the viewport's top or bottom edge, and when pinch zoomed. So it cannot land the row on a click point.
- **Toast stack.** Base UI Toast already has it: the Viewport sets `data-expanded` on every toast while it is hovered or focused, and each toast gets `--toast-index`, `--toast-offset-y`, `--toast-height` and `--toast-frontmost-height`. António's toast.tsx already used them (deck of scale 0.1 per step, 12px peek, 12px gaps when expanded); only the timing was its own (500ms on a curve outside the theme). Provider limit is 3 by default.
- **Meter.** Base UI Meter (role meter). The Indicator's width is set by Base UI from the value. Tone is worked out in meter.tsx from `warning` and `danger` and only changes the fill class: `bg-primary`, `bg-warning`, `bg-destructive`. 4px track, `bg-track`.
- **Search Input.** Input Group: a search icon addon, the input (`type=search`, role searchbox), and an inline end addon with the Spinner, a clear button or a Kbd. Escape clears.
- **Motion.** Variables: `--ease-drum`, `--ease-even`, `--duration-overlay` 100, `-quick` 150, `-move` 300, `-theme` 400. Springs: the Slider's `Spring` class (firm 520/46, rubber 300/19, sway 260/26), not exported; the Genie's two springs in use-genie.ts; the Switch squish is keyframes, not a spring.

## Part 1
**Rolling Counter** (H7), src/components/ui/rolling-counter.tsx, demo demos/rolling-counter.tsx. Display.
- Reuses: motion variables only (`duration-move ease-drum`), `useReducedMotion`.
- Each digit is a 0 to 9 column behind a one line window, moved with translateY; columns are keyed from the right, so an unchanged digit has the same transform and does not move. Intl.NumberFormat, en-GB by default. `tabular-nums`: width measured the same before and after a change.
- Screen readers: the visible number is aria-hidden; a hidden copy with aria-live polite updates 300ms after the last change, so a burst is read once with the final value.
- Reduced motion: no columns, the new number fades in (150). The first paint never fades.
- Keyboard: none needed (display only). Demo: bookings today (Add booking, Add 27), a price in euros (Beginner, Private, Group of 8), a percent.

**Image Compare** (H9), src/components/ui/image-compare.tsx, demo demos/image-compare.tsx. Display.
- Reuses: the Slider thumb look (5px corners, `shadow-thumb`, the 1px mark, the focus outline), 12px card corners.
- Pointer anywhere on it moves the handle and drags (pointer capture). Touch: `touch-pan-y` on the horizontal one, so a vertical swipe still scrolls the page.
- Keyboard: the handle is role slider; Arrow keys 5 percent (both axes), Home and End. Value text "35 percent raw".
- Labels top left and top right (bottom left for vertical), aria-hidden since the slider's label names both sides.
- Demo art: an Ericeira beach drawn in SVG from theme tokens (cobalt, info, warning, background), the raw side through a grey filter. No remote images.
- Measured: click at 80 percent gives 80, drag to 30 gives 30, Arrow Right 35, End 100, Home 0. Touch drag at 390 lands on 20.

**Slide to Confirm** (H8), src/components/ui/slide-to-confirm.tsx, demo demos/slide-to-confirm.tsx. Actions.
- Reuses: the Slider thumb look, the Slider's rubber spring constants (300/19), `bg-muted` track, `bg-selected` fill, `bg-primary` or `bg-destructive` when done, Check and Chevron icons.
- 28px track, 24px thumb. The grab offset from pointerdown is kept: measured 0px jump on mouse and on touch. Let go short: springs back (back at 0 by 900ms; overshoot stops at the track's start). Reaching the end confirms: fill covers the track (150), the label becomes the done text with a check, the thumb fades.
- Keyboard: thumb is role slider. Enter or Space takes hold (outline shows), Arrow Right 25 percent a step on the spring, Arrow Left back, reaching 100 confirms; Escape or Tab away springs back. Arrow keys before taking hold do nothing (measured 0). Value text says what to press.
- Reduced motion: back to 0 at once (measured 0 at 40ms).
- Danger tone: red chevron, destructive fill when done. Demo: send payouts, cancel the lesson (with the result line), disabled, Reset.

**Hold to Confirm** (H8), src/components/ui/hold-to-confirm.tsx, demo demos/hold-to-confirm.tsx. Actions.
- Reuses: Button (outline, or destructive for danger), `bg-selected` and destructive fills, the even curve and 300 for the drain.
- The fill is a scaleX driven only by the held state: held, linear over the hold time; let go, back to 0 on 300 even. A timer confirms at the end and is cleared on release. Measured: let go at 600ms, scale 0 after 450ms, not done.
- Keyboard: Space or Enter held (key repeat ignored, key up lets go). Measured: Space held 2.2s on the 2s one confirms.
- Screen readers: aria-label "Hold to delete booking"; once done the label goes and the done text is announced through a polite live region.
- Reduced motion: no sweep across the button; a 2px bar along its foot fills at the same pace (measured 0.47 at 600ms) and empties at once on release.
- Touch: pointer capture and no context menu, so a long press on a phone holds rather than opening the callout. Touch hold at 390 confirms.

## Part 2
**Context Meter** (H6), src/components/ui/context-meter.tsx, demo demos/context-meter.tsx. Conversation.
- Reuses: Base UI Meter (role meter, the Indicator width), Meter's track (4px, `bg-track`) and its warning and danger rule, Button ghost icon (28px), Tooltip.
- Segments are flex children of the Indicator in steps of one tone: full, 60 and 35 percent. Normal uses Primary, then warning, then destructive at the thresholds. Free is the empty track. Legend under the bar.
- Screen readers: value text "84k of 200k tokens used, 42 percent". The ring button's label carries the same.
- Ring: 16px circle, 2px line, one arc per segment in the same steps, inside a 28px ghost button. Tooltip (bottom) carries the readout and the breakdown table.
- Reduced motion: only colour and width changes, 150, as Meter.
- Demo: a Maré team agent session at 84k (calm), 158k (warning) and 186k (danger) of 200k, warning 150k, danger 180k, and the three rings in a toolbar.

**Popup** (H2), src/components/ui/popup.tsx, demo demos/popup.tsx. Inputs.
- Reuses: Base UI Select (root, trigger, listbox, typeahead, keyboard, current item focused on open), Select's own `SelectItem` rows, the menus' fluid hover (`MenuGlide`), paper look, stage theme and reduced motion scope.
- Recon showed Select's alignment cannot use a point, so Popup turns it off and anchors the Positioner to a virtual element at the press point, then offsets the list up by the current row's centre. Measured: click at (496.4, 428), current row centre at (496.5, 429). Touch tap at 390: row centre 1px from the tap.
- From the keyboard (Enter, Space, Arrow keys on the trigger) the point is the trigger's centre; the current item has focus (measured).
- No Genie: fades in 150 on drum, out 100 on even. Collision: no flip (so the row stays on the point), shifts along the edge.
- Trigger: inline text with a dotted underline and a small up and down chevron, a muted fill on hover and while open.
- Demo: lesson level in a booking row for Tomás Amaro, and the same plus the beach in a sentence.

**Prompt Box** (H5), src/components/ui/prompt-box.tsx, demo demos/prompt-box.tsx. Conversation.
- Reuses: Input Group with its textarea (grows, here capped at 160px), Button (icon 28: Send with Arrow Up, Stop), Spinner Dots, Check and Chevron icons, `bg-muted` tray.
- Enter sends, Shift Enter breaks a line (measured), IME composition is left alone. Send is aria-disabled while empty.
- Tray: hung above the box outside the flow (absolute, bottom of it on the box's top), so it never moves the field or the page: measured 0px field movement while it opens. It opens its own wrapper height (300 even) when running and folds away when idle. One line: spinner, current step (role status, fades in on change), "Step n", and a disclosure that opens the steps done so far.
- Reduced motion: tray and list show and hide at once (transition none, measured), the step line only fades.
- Demo: a scripted Maré run (Reading 3 files, Searching bookings, Checking Saturday's swell, Writing, then the answer); Stop stops it. The model slot is a Popup (Quick, Thorough).

## Part 3
**Search Input: expands** (H12), src/components/ui/search-input.tsx, demo and entry updated (updated 28 Nov).
- New prop `expandable`. At rest 28px wide (measured 28) with the icon centred; an invisible button over it (labelled with the field's label, aria-expanded false) opens it on click or focus; width grows to the class width (320 measured) on 150 even, the icon slides to its place on the same timing, and the input takes focus.
- Escape with text clears (as before); Escape when empty closes it and puts focus back on the square without reopening. Leaving it empty closes it; with text it stays open (measured 320).
- Tab: Shift Tab then Tab onto the square opens it with the field focused.
- Reduced motion: no width or padding animation (full width at 40ms).

**Toast: stack peels apart** (H13), src/components/ui/toast.tsx, demo and entry updated.
- Recon: Base UI does it; wired to António's timing: transform and opacity 300 on the drum curve, height 150 even, content opacity 150 drum.
- Measured with three toasts: folded tops 814, 802, 790 (12px peeks); hovered 814, 732, 650 (12px gaps); 6 elements carry data-expanded.
- Reduced motion: only opacity transitions (measured); entering and leaving toasts fade; the fanned list is in place at 30ms.
- Demo: Send three (Lesson saved, Instructor told, 6 students emailed).

**Toolbar dock magnify** (H11): already built (Fix 03 Part 4), checked only. Hovering the third button of the dock demo: 1.25 and 4px lift under the pointer, 1.1 and 1.04 on the neighbours. No change.

## Checks
- Every new and changed piece page and preview 200 in Day and Night, no console errors (18 page runs, plus 7 reduced motion and 9 touch runs).
- No sideways overflow at 390 on any of the nine pages.
- New icons from iconmcp, vendored in icons.tsx: number-format (Rolling Counter), before-after (Image Compare), slide-to-stop-alarm (Slide to Confirm), hold-to-record (Hold to Confirm), context-window (Context Meter), pointer (Popup), prompt-composer (Prompt Box), stop (Prompt Box's Stop).

## Calls I made
- The Slider's `Spring` class is not exported and slider.tsx is outside the brief's file list, so Slide to Confirm runs the same integrator with the rubber constants in its own file. One export from slider.tsx would let both share it, if you want that.
- Slide to Confirm uses role slider with a take-hold step before Arrow keys, as the brief asks. Screen readers hear "Press Enter to take hold" as its value text until then.
- Hold to Confirm's reduced motion "plain progress" is a 2px bar at the button's foot instead of the full fill.
- Context Meter's "neutral steps" are one tone at full, 60 and 35 percent, so the warning and danger tones keep the steps. 4px bar, as Meter.
- Popup's list is centred on the point across, not lined up on the trigger's text as Select does.
- Prompt Box's tray floats above the box rather than sitting in the flow, which is what keeps the field and the page still. The disclosure lists finished steps only; the current one is the line under it.
- Rolling Counter's locale is en-GB by default (as the € prices elsewhere), changeable with `locale`.
- Image Compare demo art uses theme colour tokens (cobalt, info, warning) inside SVG; no new colours.
- Day and Night were checked through the site theme on the preview pages, not the workbench's stage toggle; all popups (Popup list, Tooltip, toasts) carry the stage theme the same way as the others.
- The Part 3 commit also carries two fixes found while checking Parts 1 and 2: Slide to Confirm's track moved from `bg-secondary` to `bg-muted` (the fill was the same colour as the track), and Prompt Box's Send uses aria-disabled because a disabled button greys the whole Input Group.

## Skipped or uncertain
- Chromium only, no Safari or Firefox pass.
- No Library miniatures (Batch 03); tiles fall back to the icon.
- Toast stack checked with the pointer only; keyboard focus into the stack fans it too (Base UI), not measured separately.
- Popup near a viewport edge: set to shift sideways and never flip. Near the very top or bottom of the window, how the list behaves was not tested.

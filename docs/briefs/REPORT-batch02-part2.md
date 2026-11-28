# Report: Batch 02 Part 2, the motion pieces

Branch `batch-02`, on top of Part 1 (28540eb). One commit for this part. Nothing merged, pushed or deployed; no remotes touched. No packages added.

## What was built
1. **CLAUDE.md motion line.** The sentence starting "Physical controls:" replaced with the brief's text, word for word. Nothing else in CLAUDE.md changed.
2. **Spinner** (src/components/ui/spinner.tsx). One component with `variant`: ticks, ring, dots, bars, pixels, arc; default dots. Shapes, timings and curves from the board, drawn in currentColor, sized by the size class (size-4 by default, unchanged). Root is a span with role="status" and aria-label "Loading". Every look has its own cycle (1s, 0.7s, 1s, 1s, 1.2s, 1.4s); under reduced motion every look runs a 3s cycle with the same shape, child delays stretched to match. The CSS ships with the component as a React 19 hoisted style tag (one copy per page, no globals.css change). The lucide style loader is gone: Toast's loading icon now uses Spinner (dots), and the orphaned Loader2Icon and its stray comment were removed from icons.tsx. Every other Spinner caller (Attachment, Error State, Input Group, Marker, Inline Edit, Search Input) gets Dots with no change. Demo: the six at 28px with their names, each in a Primary button reading "Saving", and three sizes of the default (12, 16, 24px). pieces.tsx code sample matches.
3. **Resizable learns** (src/components/ui/resizable.tsx), so Split View and every resizable layout get it.
   - Samples, the 2s replace rule, the last 40, `favourite()` (recency halving every 5, sigma 8px, support 2.5 within 16px) and the 10px replace threshold are the board's maths, in pixels of the panel before the handle.
   - Hold within 10px, line thickens to 2px in the foreground token; 300ms still (under 2px) lets go and the edge follows the hand with the offset kept for the rest of the drag. Dashed marker (muted foreground at 60%) only while dragging.
   - Arrow keys along the group move 8px and never snap; Home, End and Enter stay stock.
   - Horizontal and vertical groups, per handle. Persisted in localStorage under `antonio:resizable:<group id>` when the group has an id (try/catch around every read and write); without an id, kept while the page is open.
   - `forgetLearnedWidths(id)` exported for the demo's button.
   - Demo: a Learns row first on the Resizable page (Split View list and detail, id `library-resizable-learns`), a quiet px readout, the brief's line and a small "Forget learned width" button. The other rows stay.
4. **Genie** (src/components/ui/use-genie.ts), used by Dropdown Menu (so Menubar and Dropdown submenus too), Popover (so Date Picker, Confirm Popover, Filter Bar, Time Picker and the rest built on it), Select, Combobox (so Tags Input) and Autocomplete. Their old zoom, slide and fade classes are removed. Context Menu keeps `menuMotion`; Tooltip, Hover Card and Navigation Menu are untouched.
   - Two springs, mass 1, the board's constants exactly (open 520/34 front, 260/28 back; close 300/30 front, 520/40 back). Back spring drives the cross axis from half the trigger's cross size at its centre. Content fades in over back progress .45 to .75, out over .7 to 1.
   - All four sides, read from the popup's final `data-side`, so a flip pours from the right edge (checked: Time Picker near the bottom of the page flips to top and pours up out of the trigger's top edge). Select laid over its trigger (`data-side="none"`) grows from the trigger's own box in both directions.
   - Position and layout never change. While the springs run, a shape layer behind the popup (inside its positioner) carries the popup's own background, border, corners and shadow, read from the popup's computed style; the popup's content is clipped to the same shape. When the open settles, the popup takes its paper back in the same frame and the layer is removed: no shadow pop.
   - Toggling mid way restarts from the current position and speed. If the popup changes size mid way (a list filtering while it opens), the springs continue from where they are toward the new shape.
   - Focus is untouched: Base UI moves it as before (checked: Enter on the menu button puts focus on the first row; Escape returns it to the button).
   - Close stays mounted until the springs settle, then unmounts (menu: still mounted at 300ms, gone by 500ms).
   - Reduced motion: no shape; fade in 150 on the drum curve, out 100 on the even curve, read from the motion variables.
   - Dropdown Menu demo: the line "Opens out of its button and pours back in." under the menu.

## How the two hard parts work (for later parts)
- **Genie and unmounting.** The springs are simulated ahead (60fps samples) and played as Web Animations on the popup and the shape layer. Base UI waits for a popup's finite animations before unmounting, so no change to any Root, no actionsRef and no onOpenChange wiring was needed. A MutationObserver on `data-open` starts the close before Base UI looks for animations.
- **Resizable drag.** The library starts its drag from a document capture listener that skips events already handled. A window capture listener on each handle claims pointer downs inside the library's own hit area (the handle grown to 10px, 20px on coarse pointers), so drags start exactly where they did, and moves the edge through the group's `setLayout`. The library still owns layout, limits, Home, End, Enter and double click.
- **Reduced motion.** Spinner reads it in CSS (`--spinner-scale` under the media query); Genie reads `matchMedia` at each open and close. Part 3's local switch needs to mirror the Spinner rule under its scope and route Genie's check through its hook.

## Calls I made
- Toast's loading icon became the Dots Spinner (the lucide style loader had to go and Toast was its last user).
- Spinner keyframes ship in the component as a hoisted style tag, since globals.css is outside this part's scope.
- Spinner piece description: "A small looping mark that shows something is in progress." (was "spinning icon", no longer true of Dots).
- The six "Saving" buttons in the Spinner demo are enabled, so the spinner shows at full Primary text colour as on the board.
- "Session only" for groups without an id means while the page is open (in memory). There is no key to store them under.
- A sample is the size of the panel before the handle, in px. In a group of three or more, each handle learns its own.
- Keyboard moves are not samples; only pointer let goes are.
- Held line: 2px in the foreground token, no transition. At rest and while dragging off the learned width, the handle keeps its stock look (no hover darkening).
- "One line under the stage" (Resizable, Dropdown Menu) is a muted 12px line inside the demo, under the piece, since piece pages have no slot under the stage.
- The trigger is found as the open trigger or field (data-popup-open or aria-expanded, or a close ancestor such as a combobox's chips) matching the anchor size Base UI gives the positioner, nearest first. It is kept from open to close, so a Menubar menu pours back into its own trigger even when the next one is opening. If none is found, the popup fades (the reduced motion behaviour).
- Corners during the Genie are the popup's own radius, capped at half the shape's width or height (the board capped at half the width).
- Shape and content are hidden while the shape is under 0.5px in either direction, as the board does.

## Checks
- `npx tsc --noEmit` clean. `npm run build` clean after deleting .next. ESLint clean on every changed file.
- `next start` on port 3214 (3210 and 3212 left alone). Spinner, Resizable, Menu, Menubar, Popover, Select, Combobox, Autocomplete, Tags Input, Date Picker, Time Picker, Confirm Popover, Filter Bar, Split View, Toast and Context Menu return 200; no console errors in Day, Night or reduced motion runs.
- Resizable (probe.py): three let goes near 290px learn 290; a drag to 296 holds at 290 with the 2px line and the marker; a 400ms pause then 20px more gives 310 (offset kept); arrows 290, 298, 282; Home and End stock; the vertical group holds too; the store survives a reload and Forget clears it.
- Genie (genie.py, sides.py): menu opens from the button and settles by about 450ms with the layer gone; close stays mounted to the end of the springs; mid-way reverse; all four Popover sides, Time Picker flipped to top, Select over its trigger, Combobox, Autocomplete, Tags Input (resizing while filtering), Date Picker, Filter Bar, Menubar and the Action Bar menu (side top) all pour from their trigger and clean up. Reduced motion: no shape, fades only.
- Keyboard (keyboard.py): Resizable Tab in to the handle, arrows, Tab out to Forget; Menu, Select, Popover and Combobox open by keyboard, Escape closes and returns focus, Tab moves on.
- Screenshots: screenshots/batch02/part2/, with `part2-sheet-day.png` and `part2-sheet-night.png` (stage tiles, three per row, then frame strips for Genie open, close, left side, reduced open and close, the Resizable hold and both spinner speeds). Frames are taken with the animations paused at set times after the trigger, so they are exact.

## Skipped or uncertain
- The board's dark ring colours and shadow are not used; everything is on António's tokens.
- Dropdown submenus use the Genie (they are Dropdown Menu content); Context Menu submenus keep their drop in. Say if Dropdown submenus should keep the old one.
- In the Genie, the paper colours are read when each open or close starts. If Day and Night swap during the half second a popup is moving, that one animation finishes in the old colours.
- ESLint was run on the changed files only, not the whole project.

## Icon swaps
None. Loader2Icon removed from icons.tsx as an orphan of this part (its only users were Spinner and Toast).

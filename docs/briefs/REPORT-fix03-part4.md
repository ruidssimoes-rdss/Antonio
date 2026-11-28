# Report: Fix 03 Part 4, Data Table (26) and Toolbar dock (40)

Branch fix-03. Production build and type-check clean, lint clean on the changed files. Checked on `next start` at port 3262 (3210 and 3212 left alone).
Sheets: screenshots/fix03/part4/part4-sheet-day.png and part4-sheet-night.png (2523px tall, one each). Scripts and raw results beside them: shoot.py, probe.py, sheet.py, checks.json, probe.json.

## 26. Data Table
All in src/components/ui/data-table.tsx, so every Data Table gets it.

**Resizable columns.** Each header (not the selection or actions columns) has a resize edge on its end.
- Drag it: the column follows the pointer. Measured: +60px drag gave +60px.
- Double click: fits the column to its widest content on the current page (School: dragged to 64, double click back to 138).
- Focusable (`role="separator"`, labelled "Resize School"); Arrow Left and Right change the width by 8px (Right, Right, Left: 138 to 146).
- Minimum 64px (a 400px drag left stops at 64).
- Look: a hairline on hover, the 2px text colour line while held or focused (Resizable's held line).
- How widths work: on first paint the table is laid out by the browser and each column's width is measured, then the table switches to fixed widths. A last empty column takes the leftover room, so dragging one edge moves only that column. Widths are measured again once the web font has loaded.

**Columns control.** The existing Columns menu, now with "at least one stays on": the last shown column's switch is disabled.

**Drag a header to reorder.** Past 4px of travel the header lifts (selected fill) and follows the pointer, the others slide aside on `--duration-move` with the drum curve, and a 2px text colour marker shows where it lands. Release drops it there; a click after a drag does not open the menu. Reduced motion: nothing shifts and the header stays put; only the marker shows (checked: no transforms under reduced motion). Mouse and pen only; on touch the menu's Move items do it.

**Kept with an id.** `id` stores widths, order and hidden columns in localStorage (`antonio:data-table:<id>`, inside try/catch, like Resizable). Checked: move, hide, resize, reload, layout comes back the same.

**Header menu.** Every header is a button (click, Enter or Space) that opens a Dropdown Menu with the Genie, anchored to the header, in four groups with separators:
1. Ascending, Descending, No sorting: the current one has the selected fill and a check.
2. Filter column: a small filter field (24px Input Group, filter icon, remove button) opens for that column in a row under the header row, focused. Typing filters; Esc or the remove button closes it and clears it, and focus goes back to the header. A filtered column shows a small dot after its name.
3. Move right, Move left, Move to right end, Move to left end, each disabled where it cannot apply (first or last column).
4. Hide column (disabled for the last shown column). Focus then goes to Columns, since the header is gone.

Every item has an iconmcp icon. The sort state shows as an arrow in the header. Checked by keyboard: Enter on Student, Descending sorts (Tomás Amaro first), focus back on Student.

**New variant: icons in the header row.** `headerIcons` puts a small muted icon before each name, from `meta.kind`: text (Type), number (Hash), date (Calendar), status (Circle dot), person (User). Its own demo row.

**Demo and samples.** Maré bookings, 15 rows: student, school, lesson, date (Lisbon time), instructor, status (Confirmed, Weather hold, Cancelled), amount (€45.00 to €120.00), plus selection and a row menu (Change lesson, Copy booking ref, Cancel booking). Three rows: the full table with `id="mare-bookings"`, Icons in the header row, Empty. The pieces.tsx sample, description and use notes match.

**API changes.** Columns now give `header: "Student"` as text; the table draws the header button. `DataTableColumnHeader` is gone (its only user was the demo). New `meta` fields: `kind`, `align: "end"`, `fixed`. New props: `id`, `headerIcons`. Every data column is filterable as text from its menu; a column can pass its own `filterFn` (the demo's date filters on the date as shown).

## 40. Toolbar dock
`<Toolbar variant="dock">` in src/components/ui/toolbar.tsx.
- Magnification by pointer position along the row: each button's strength is 0.4 to the power of its distance in button steps, so the falloff is smooth, not stepped. Measured: under the pointer 35px (1.25) lifted 4px; neighbours 30.8px (1.1) lifted about 2px; next pair 29.1px (1.04).
- Grows from the bottom edge. Buttons move apart so they never overlap (the 4px gap holds); the bar behind them widens by the same amount on both sides, centred.
- Following the pointer: `--duration-quick` on `--ease-drum`. Leaving: settles back on `--duration-move`, `--ease-drum`.
- Keyboard focus (focus visible) gives the focused button the hovered size (checked: Payouts at scale 1.25 after Tab and three Arrow Right).
- `ToolbarButton tooltip="Bookings"` shows the label above the button, the same Tooltip as the header dock.
- Touch (`hover: none` or touch pointer) and reduced motion: no magnification, plain hover and press (checked: no transforms in either).
- Demo: "Dock" row in the Toolbar demo with the Maré dock (Bookings, Schools, Instructors, Payouts, Messages, Settings), Bookings marked as the current page. Sample and use note added.

## Checks
- /library/data-table and /library/toolbar, Day and Night: 200, no console errors (also none under reduced motion).
- Keyboard: Data Table Tab goes Filter students, Columns, select all, then each header button and its resize edge; Enter opens the header menu; Esc closes the filter. Dock: one Tab stop, arrows move, focused button grows, Tab out settles it.
- Reduced motion: header drag shows only the marker; dock does not grow.
- Frame strips: header drag (0, 140, 400ms), pointer arriving on the dock (0, 60, 400ms), pointer leaving (0, 120, 400ms), Day and Night.

## Calls I made
- Header menu opens on click (not on press), so a header can also be dragged. It is one menu for the table, anchored to the clicked header.
- Minimum column width 64px. Selection and actions columns keep their natural width, do not resize, move or open a menu, and are not in Columns.
- Unsorted headers show no arrow; the arrow's room is kept so sorting never cuts the name. Number columns (align end) keep it before the name so the name lines up with the numbers.
- The filtered dot sits on the name's top corner, 4px, in the text colour.
- Multiple columns can have filter fields open at once; they share the one row under the headers.
- Only the headers make room while dragging; the body columns move when it is dropped.
- Header drag is mouse and pen only (touch drags would fight scrolling); touch uses the menu's Move items.
- Double click fits to the rows on the current page, not all pages.
- Dock falloff: 40 percent per button step, which gives the brief's 1.25, 1.1 and 1.04 exactly.
- Dock tooltip sits 20px above the button (9px usual plus the 11px the button grows), so it clears the grown button.
- Dock uses the existing toolbar look (6px corners, border, background); only the bar is a separate layer so it can widen.
- Demo table is 960px wide at most; with the code panel open at 1920 the stage is narrower, so the table scrolls sideways inside its frame (the Status, Amount and actions columns are off to the right until scrolled). With the code panel closed it all shows.

## Skipped or uncertain
- Dropdown Menu now passes an optional `anchor` to its positioner (no visible change), so the header menu can sit on a header that is not its trigger.
- Two lint rules are switched off on single lines in data-table.tsx with a reason: setting state in a layout effect to read localStorage and measure columns before the first paint.
- No new motion variable was needed.
- Data Table and Toolbar keep their New tags (added 27 and 28 Nov), as Part 3 did for New pieces.

## Icon swaps
None. New from iconmcp, vendored in icons.tsx: ArrowLeftToLineIcon, ArrowRightToLineIcon (move to an end), HashIcon (number), CalendarIcon (date), CalendarCheckIcon (Bookings), SchoolIcon (Schools), UsersIcon (Instructors), WalletIcon (Payouts), SettingsIcon (Settings). Reused: ArrowUp, ArrowDown, ArrowLeft, ArrowRight, ChevronsUpDown, FilterLines, EyeOff, Check, Type, CircleDot, User, Messages.

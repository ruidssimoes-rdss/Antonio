# Report: Fix 03 Part 3, piece fixes (notes 7, 13, 14, 22, 30)

Branch fix-03. Production build and type-check clean, lint clean on the changed files. Checked on `next start` at port 3252 (3210 and 3212 left alone); "before" shots taken from the Part 2 build on port 3250 before rebuilding.
Sheets: screenshots/fix03/part3/part3-sheet-day.png and part3-sheet-night.png (3677px tall, one each). Scripts and raw results beside them: shoot.py, states.py, sheet.py, after.json, states.json.

## 7. Toast
The loading toast's icon is `<Spinner variant="bars" />` (toast.tsx). Spinner's default stays Dots; nothing else changed. Checked: the toast's spinner reports `data-spinner="bars"` in Day and Night; under reduced motion its cycle is 3s, as for every spinner.

## 13. Today in calendars
In calendar.tsx, so Date Picker, Date Range Picker, Date Time Picker and anything on Calendar get it.
- Today's button carries `data-today`. Its number is `--cobalt` at weight 500, with a 3px dot centred 3px from the bottom of the cell. The dot is drawn in the text colour, so it follows the number.
- The old today look (the selected fill on the cell) is gone, so today no longer reads as picked.
- Hover: the plain hover shade underneath; number and dot stay cobalt (a Night hover rule turned them grey at first, fixed and rechecked).
- Selected today (single, range start or range end): the selected fill, number and dot in the selected text colour.
- Today inside a range: the range fill, number and dot stay cobalt.
- Measured in Day and Night for plain, hover, selected, range middle, range end and the Date Picker popup (states.json).
- Demo: a new first row, "Today in cobalt, a lesson day picked", opens on today's month with a day three days away picked (three days back when that crosses into the next month). The other three rows are unchanged. Today is read in the browser only, as the demo already did, so the build never reads the date.
- Calendar is tagged Updated (28 Nov). Date Picker keeps its New tag.

## 14. Time Picker step
- `step` is in minutes, typed as `1 | 5 | 10 | 15 | 30 | 60`, default 15 (was 1). Typing stays the only input; no scroller.
- Arrow Up and Down on the minutes move the whole time to the next or previous step and carry into the hour (10:45 up is 11:00, 23:45 up is 00:00). Arrow keys on the hours still move one hour.
- A typed time rounds to the nearest step when focus leaves the field (not when moving between its own hours and minutes): 10:47 becomes 10:45 at step 15, 07:43 becomes 07:45 at step 5.
- Date Time Picker passes `step` through. No other list of times exists in António, so nothing else needed the step.
- Because typed times now round, "off the step" can no longer happen, so the old "Invalid, off the 15 minute step" demo row is now "Invalid, outside lesson hours" (21:00, "Lessons run from 08:00 to 19:00.") using the `invalid` prop.
- Demo keeps "Step of 15 minutes" and adds "Every 5 minutes" (Tide check, 07:35). Code sample shows both `step` values; the use note explains the step and rounding.

## 22. Segmented Control
The cause was not only padding on the small size: options were `flex-1` inside a fit-width track, so they were made equal by squeezing the widest one. Measured before: small "Foundations" had 0.3px between its text and its pill, and default "System" (Theme row) 2.1px. Now the track is a grid of equal columns as wide as the widest option, so every option keeps its 8px side padding. Measured after, every row at both sizes: at least 8px each side; icon only, 8px each side (default and small). Full width still fills its container.

## 30. Diff in Night
Night only (Day measured identical before and after):
- Fills: 20% to 30% of `--destructive` and `--success`.
- Text: was plain foreground; now tinted, 40% of the hue mixed into foreground (oklch lightness 0.83, under the Night ceiling at 0.91).
- Removed strike line: full `--destructive` (was 70%).
- Contrast, text on its own fill over the Night background: removed about 5.9:1, added about 5.6:1 (calculated from the computed colours).
- Before and after side by side in the Night sheet; the Day sheet shows Day unchanged.

## Checks
- Six piece pages (Toast, Calendar, Date Picker, Time Picker, Segmented Control, Diff), Day and Night: all 200, no console errors.
- Keyboard: Calendar arrow keys move focus (10, right, down lands on 18); Time Picker Tab in, Arrow Up and Down, type, Tab out rounds and moves on to the next field; Segmented Control Arrow Left plus Enter picks Foundations.
- Reduced motion: toast Bars run a 3s cycle; Segmented Control's pressed fill has no transition (it jumps); the six pages load with no errors.
- Frame strips: toast Bars (450, 620 and 775ms after the click, still loading); Segmented Control small, picking Overview (10, 65 and 400ms).

## Calls I made
- Today's dot is 3px, 3px above the cell's bottom edge, in the number's colour.
- Today in the middle of a range keeps its cobalt number as well as the dot.
- Arrow keys on the minutes carry into the hour; on the hours they still move one hour, whatever the step.
- Rounding happens only when focus leaves the whole field, so typing 4 then 7 is not rounded halfway through.
- A `defaultValue` off the step is shown as given until the field is touched and left; it is not rounded on load.
- Replaced the "off the step" invalid demo with an "outside lesson hours" one (Maré copy), since off-step times can no longer exist.
- Segmented Control: fixed the cause (equal columns sized to the widest option) instead of adding padding only to small, so every size is fixed; options stay equal width as before.
- Diff Night: tinted the text toward its hue rather than keeping it plain foreground, so "raise the text" reads as added or removed and not just brighter.
- Calendar tagged Updated 28 Nov; Time Picker, Segmented Control, Diff and Date Picker keep their New tags (following Part 2, which did not add Updated dates to New pieces).

## Skipped or uncertain
- In the Calendar range crops the bottom row looks faded: that is the stage's scroll fade at the edge of the viewport, not the calendar.
- Unrelated, noticed, not touched: the Toast demo's copy still says "Release 1.0" (Part 5's Maré sweep).

## Icon swaps
None.

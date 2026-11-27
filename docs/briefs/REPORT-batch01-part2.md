# Report: Batch 01, Part 2 (forms, 13 pieces)

Branch `batch-01`, continuing from Part 1. One commit at the end. Nothing merged, pushed or deployed; no remotes touched.

## Status tokens (done first, as the brief asks)
Password Input's strength bars needed status colours, so this part added them once:
- `--success`, `--info` and `--warning` in globals.css for Day and Night, with `--color-success`, `--color-info` and `--color-warning` so `text-success`, `bg-warning` and so on work.
- Values are what toast.tsx derived before: `--destructive`'s lightness at 60 percent of its chroma, hues 150, 250 and 70. Day: `oklch(0.577 0.147 h)`. Night: `oklch(0.704 0.115 h)`. All are far darker than the Night ceiling (lightness 0.704 against 300 #e2e2e1).
- They are written as plain values, not `oklch(from var(--destructive) ...)`, so a `.light` sample inside a Night page gets the Day values.
- toast.tsx now uses `text-success`, `text-info` and `text-warning`. It looks the same as before.

## What was built
All 13 are in the Inputs group and in A to Z order in the Library list, the sidebar and Cmd K. Each one has a file in src/components/ui/, a demo, and an entry in pieces.tsx with a code sample that matches the demo.

| Piece | Source | What the demo shows |
|---|---|---|
| Autocomplete | Base UI Autocomplete | suggestions filter as text is typed, the matched part in weight 500, free text kept, an empty line ("No piece matches. The text stays as typed."), first match highlighted, disabled |
| Date Picker | shadcn recipe: Popover + Calendar, with a field-shaped trigger | single date, date range (two months), presets for one date and for a range, disabled dates (weekends and anything before 1 Dec), label inside the field, invalid, disabled |
| File Upload | composed: native input, Button, Progress | drop zone idle and drag over, file list with size, remove, progress per file and an error per file, single-file compact button, disabled. Files dropped on the first zone pretend to upload |
| Form | Base UI Form and Fieldset with António's Field | two fieldsets with legends, help text, errors under each field on submit, focus on the first error, Cancel and Request access |
| Inline Edit | composed | title and body sizes, click or Enter to edit, Enter saves, Escape cancels, saving and error states |
| Number Field | Base UI NumberField in an Input Group | steppers, min and max, step of 5, euro (pt-PT) and pound (en-GB) with locale decimals, percent suffix, no steppers, disabled, invalid |
| Password Input | Input Group variant | Show and Hide, a strength hint (four bars and a word), invalid, disabled |
| Range Slider | the existing Slider with two thumbs | min and max values, a minimum gap (2 hours), step of 5, disabled. Same spring, ticks and value tags as Slider |
| Rating | Base UI RadioGroup and Radio | five marks, arrow keys, hover preview, read only, halves in read only, disabled |
| Search Input | Input Group variant | search icon, clear button once filled, loading, a ⌘K key cap, a live search with a spinner and a result count, disabled |
| Segmented Control | António's Toggle Group (single) on a filled track | text, icon and text, icon only, full width, both control sizes (28px and 24px), disabled |
| Tags Input | Base UI Combobox, multiple, with António's chips | Enter adds, Backspace removes the last, a limit of 3 with a count, suggestions where several can be picked, empty, disabled |
| Time Picker | Input Group with spinbutton segments; Date Time Picker combines it with Date Picker | 24 hour, 12 hour, a 15 minute step, empty, invalid (off the step), disabled, Date Time Picker |

## Changed outside the new pieces
- **Calendar (bug fix).** The arrow keys did not move focus in Calendar, on its own page or inside Date Picker. The cause: the day button's focus effect had a ref that was never attached to the button. I added `ref={ref}` (one line in calendar.tsx). The arrow keys work now, and the Calendar page looks the same.
- **toast.tsx** now uses the status tokens (see above).

## Calls I made (overrule any)
- **Rating marks are dots, not stars.** IconMCP was blocked (see Icon swaps), so there is no star icon. A mark is a 12px circle: filled in the text colour when on, outlined in the control edge when off, and in muted text while hovering ahead of the current value. Halves fill the left half.
- **Password Show and Hide is a text button**, "Show" or "Hide", not an eye icon. There is no eye-off icon to pair with the eye. It is a toggle (`aria-pressed`).
- **Strength rule:** under 8 characters is "Too short". From there, mixed case, a number and a symbol each add one step, and 14 or more characters adds one more. The steps are Weak, Fair, Good and Strong. Bar colours: Too short and Weak use destructive, Fair uses warning, Good and Strong use success. The word stays muted. An empty field shows "8 or more".
- **Date Picker trigger** is a field-shaped button (Input's border, corners and height), not an outline Button. It turns to the field focus edge and halo while open, and uses the button outline on keyboard focus. The calendar icon sits on the left. With a label inside, the label sits on top and the icon moves to the right.
- **Date Picker opening focus:** focus goes to the chosen day, else today, else the first day that can be picked, so the arrow keys work at once. Picking the chosen day again keeps it (`required`). A single date closes the picker. A range stays open until Escape or a click outside, so the end date can still change.
- **Presets** sit in a column left of the calendar, with no divider line (no one-sided borders). The preset that matches the current value shows the selected fill. Presets can be a function, so "Today" is read when the picker opens. Reading the date during the build made the build fail.
- **Date formats:** "Fri 4 Dec 2026"; a range is "30 Nov to 4 Dec 2026" (the year once when both dates share it).
- **Time Picker step:** arrow keys move minutes to the next or previous multiple of the step. A typed minute is kept as typed, and if it is off the step the field shows as invalid. The field never rounds it silently. Empty segments show "--". Clicking the field outside a segment focuses the hours.
- **Time Picker 12 hour:** the AM or PM segment takes A or P, or the arrow keys. Arrow keys on the hours stay within the same half of the day.
- **Number Field steppers** sit together at the end (minus, plus), after any suffix. The pt-PT euro shows "1250,00": Portuguese only groups thousands from five digits, which is correct for that locale.
- **Number Field limits:** a stepper at min or max is disabled and dims itself. The field does not dim; Input Group would normally dim the whole group when anything inside is disabled, so Number Field overrides that.
- **Segmented Control colours:** the track is `--muted` (Night: `--input` at 40 percent) and the moving highlight is `--selected`. The chosen text is foreground and the others are muted. In Day, the track and the highlight are close (#f8f8f7 and #efefee). They read in the screenshots, but this is the first place to look if it feels too faint.
- **Segmented Control** keeps one option on: pressing the chosen one again does nothing.
- **Autocomplete match:** the matched part of a suggestion is foreground weight 500, the rest muted.
- **Tags Input:** at the limit the field stops taking text and the suggestions close. A tag typed twice (any case) is not added again.
- **File Upload:** the drop zone is a dashed full border in the control edge colour. Drag over turns it to the field focus edge and the selected fill, and the title becomes "Drop to upload". A file with an error gets a softer destructive border, an error line and a red file icon. The demo's drag over state is pinned with a `dragging` prop, since a screenshot cannot hold a drag.
- **File Upload copy and sizes:** sizes are shown as B, KB and MB, one decimal for MB. While uploading, the size reads "64% of 825 KB".
- **Inline Edit:** leaving the field saves, the same as Enter. While saving, the field is read only with a spinner. A returned message keeps the field open, with the error under it. Text and field share one box, so nothing moves when it switches. The pencil shows on hover and keyboard focus only.
- **Form:** values are read with FormData in `onSubmit`. Base UI's `onFormSubmit` and `errors` only see controls inside Base UI's own Field, and António's Field is plain markup, so those values came back empty. Errors show on submit only, focus moves to the first field with an error, and Cancel resets the form and clears the errors. Field labels turn red with their errors; that is António's existing Field style.
- **Range Slider** is a thin wrapper over Slider. `minGap` becomes Base UI's `minStepsBetweenValues`, and a thumb pushed into the gap pushes the other one along.
- **Piece name** for "Form and Fieldset" is **Form** (slug `form`). The description names fieldsets.

## Checks
- `npx tsc --noEmit` is clean. `npm run build` is clean, from a deleted .next.
- eslint is clean on everything changed. One error remains in src/components/ui/carousel.tsx: it was already there and Part 2 did not touch that file.
- 13 new pages, plus Toast and Calendar: 200 in Day and Night, no console or page errors (60 loads).
- Keyboard pass (screenshots/batch01/part2/keys.py), all passing:
  - **Date Picker:** Enter opens it on Fri 4 Dec, Right arrow moves to Sat 5 Dec, Enter picks it and closes, focus returns to the trigger, Tab moves on. A range can also be picked by keyboard, and Escape closes it.
  - **Time Picker:** Up gives 15:30, Right then typing 45 gives 15:45. Step 15 goes from 15 to 30. P switches to PM.
  - **Number Field:** Up steps the value and stops at 20.
  - **Password Input:** typing updates the hint. Tab reaches Show, and Enter shows the text.
  - **Search Input:** Escape clears. The clear button clears and puts focus back in the field. The live spinner shows, then "2 pieces".
  - **Tags Input:** Enter adds a tag and Backspace removes it. At 3 of 3 nothing more is added. A suggestion can be picked with Down and Enter.
  - **Autocomplete:** "rat", then Down and Enter, fills in Rating. The empty line shows, and the typed text is kept.
  - **File Upload:** the zone gets the focus outline. Adding a PDF and a .txt file gives "Uploaded" and "Only PDF, PNG or JPG."
  - **Form:** submitting empty shows three errors with focus on the first. Submitting filled shows "Request sent for Tomás Amaro."
  - **Segmented Control:** Right and Space pick Night, and the highlight lands on it.
  - **Range Slider:** the gap holds at 9 to 11.
  - **Rating:** Right arrow goes from 3 to 4.
  - **Inline Edit:** Enter edits and Escape cancels with focus back on the text. Enter saves, with the spinner, then focus comes back. An empty name shows the error.
- Night: every new colour is a token. The status tokens sit far below the ceiling, and nothing uses a raw white or a light grey.
- Screenshots (gitignored), in screenshots/batch01/part2/:
  - Each page at 1920 by 1080, Day and Night: `<slug>-day.png` and `<slug>-night.png`.
  - Each stage alone with the code panel closed: `<slug>-stage-*.png`.
  - The scripts that made them: shoot.py, keys.py and sheet.py.
  - **Review images: `part2-sheet-day.png` and `part2-sheet-night.png`.** Three tiles per row, each cropped to the piece.

## Skipped or uncertain
- The dev server still stalls on the external drive (as in Part 1), so all checks ran on production builds (`next start` on port 3210, which now serves this branch).
- Number Field's drag-to-change label (Base UI's scrub area) is not used. It was not in the brief.
- Tags Input has no invalid example in the demo. `invalid` is supported, but the brief did not list it.
- The Inline Edit "Error" demo row pins its message with the `error` prop. If it is cancelled and opened again, the pinned message shows again. The interactive rows behave normally.
- Toast's demo is unchanged. It is in the sheets because its colours now come from the tokens.

## Icon swaps
IconMCP was not reachable: every call was refused because the tool permission was not granted in this headless session. Following rule 4, I used the nearest icons already in icons.tsx. No icon was added.

| Piece or need | Wanted | Used instead (already vendored) |
|---|---|---|
| Autocomplete (Library icon) | its own | ListViewIcon |
| Date Picker | its own | DatePickerIcon (shared with Calendar) |
| File Upload | upload file | FileIcon |
| Form | form | FileTextIcon |
| Inline Edit | edit text | PencilIcon |
| Number Field | number stepper | PlusIcon |
| Password Input | password field | EyeIcon |
| Range Slider | two-thumb slider | SliderHorizontalIcon (shared with Slider) |
| Rating | star | CircleDotIcon |
| Search Input | search field | SearchIcon (SearchFieldIcon is Input Group's) |
| Segmented Control | its own | SegmentedControlIcon (shared with Toggle Group) |
| Tags Input | tags | TagIcon |
| Time Picker | time field | ClockIcon |
| Password hide | eye off | no icon: a "Show" or "Hide" text button |
| Rating mark | star | no icon: a dot |
| Drop zone | upload | ArrowUpIcon |

If IconMCP is allowed in a later session, these 13 Library icons, plus a star and an eye-off, are worth vendoring.

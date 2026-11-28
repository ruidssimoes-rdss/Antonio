# Batch 01: audit fixes and 35 new pieces

## How this runs
Four parts, each run by its own headless session, one after another, overnight. Your prompt names the part you do. Do that part only, then stop.
- Branch: `batch-01` (Part 1 creates it off main; Parts 2 to 4 continue on it).
- Commit at the end of your part with a plain message (no attribution lines). Never merge, push or touch remotes.
- If the build fails and you cannot fix it inside your part's scope, commit what builds, write the report with FAILED as its first line, and stop.
- Rui asked for every piece below on 27 Nov 2026, so the CLAUDE.md line "new pieces outside shadcn only when a screen needs them" is met.

## Read first (every part)
- CLAUDE.md, src/app/globals.css, the top 20 lines of CHANGELOG.md.
- src/app/library/pieces.tsx (the piece list, groups, icons, code samples) and two existing demos in src/app/library/demos/ as the pattern for a demo.
- src/components/ui/use-glide-highlight.ts and src/components/ui/scroll-progress.tsx (António's moving highlight and scroll ticks).
- docs/briefs/REPORT-motion-01.md, section 1, for how motion is wired.
- The premium-ui skill if it is installed.

## Rules for every piece (every part)
1. **Source order.** Stock shadcn recipe first (shadcn docs or registry), then a Base UI primitive already in @base-ui/react (Autocomplete, Combobox, NumberField, Meter, Toolbar, Form, Fieldset, Slider, Toggle Group), then the closest António piece. Build new UI by composing António pieces (Button, Input Group, Popover, Badge, Item, Field) before writing new markup.
2. **Look.** António's variables only: colour, type, size, corners, spacing, focus, states, motion. No literal colours, sizes or durations. Weights 400 and 500. Controls at António's control height. Selected states use the selected fill, never the accent. No one-sided borders or accent bars.
3. **Motion.** Only what CLAUDE.md allows: fades, short transitions, one moving highlight per control (use-glide-highlight), on the motion variables. No springs. Reduced motion turns it off.
4. **Icons.** IconMCP only, vendored into src/components/icons.tsx, one new icon per new piece for the Library list plus any the piece needs. If IconMCP is unreachable, use the nearest icon already in icons.tsx and list each swap in the report. Never add an icon package.
5. **Piece page.** Each new piece: a file in src/components/ui/, a demo in src/app/library/demos/ showing every variant and state named below with realistic copy (placeholder person: Tomás Amaro), an entry in pieces.tsx (slug, group, icon, one-line description, code sample that matches the demo), so it shows in the Library list, the sidebar and Cmd K. Sidebar and Library list stay alphabetical.
6. **Copy.** No personal pronouns on the site (no I, my, you, your). No em or en dashes anywhere.
7. **Accessibility.** Correct roles and labels, full keyboard use, focus visible for keyboard only, as António's other pieces do.
8. **Night.** Check every piece in Night; nothing lighter than the Night ceiling.
9. **Dependencies.** Only `@tanstack/react-table` may be added (Part 3, Data Table). Nothing else.
10. **Scope.** Touch only src/components/ui/, src/components/icons.tsx, src/app/library/ (demos and pieces.tsx), the files Part 1 names, CHANGELOG.md, your report and screenshots. Do not change globals.css unless a fix below says so; if a piece seems to need a new variable, use the nearest existing one and list it.

## Status tokens (added after Part 1, applies to Parts 2, 3 and 4)
Part 1 found António has no status tokens (only --destructive). The first part that needs a status colour (success, info, warning) does this once, before anything else: add `--success`, `--info` and `--warning` to src/app/globals.css for Day and Night, with their Tailwind colour mappings, derived the way toast.tsx derives them now (from --destructive's lightness and chroma, hues 150, 250 and 70, 60 percent chroma), under the Night ceiling. Then switch toast.tsx to the new tokens. Every later piece uses these tokens; no part invents its own status colours. This globals.css change is allowed despite rule 10. Note it in the report.

## Checks at the end of every part
- `npm run build` and type-check clean. Delete .next first if a change seems to do nothing.
- Every new or changed piece page returns 200 and renders in Day and Night with no console errors.
- Keyboard pass on every new interactive piece: Tab in, operate, Tab out.
- Screenshots at 1920 wide, Day and Night, of every new or changed piece page, using the method in screenshots/motion02/shoot.py, saved to screenshots/batch01/part<N>/. Then one contact sheet per part, `part<N>-sheet-day.png` and `part<N>-sheet-night.png`, all of that part's pieces in a grid with their names, so Rui reviews the part in two images. Each tile in the sheet is cropped to the preview stage only (no site header, sidebar or code panel) so the piece is readable at review size; at most three tiles per row.
- One dated line at the top of CHANGELOG.md for your part.
- Report: docs/briefs/REPORT-batch01-part<N>.md with: what was built or fixed, per piece the source used (shadcn recipe, Base UI primitive or composed), **Calls I made** (every look or behaviour decision with no precedent, one line each, so Rui can overrule), skipped or uncertain items, icon swaps.

---

## Part 1: audit fixes
Fix each item in its existing piece; change globals.css only where marked.
1. **Landing drum shadow clipped.** The fade or shadow at the top and bottom of the word drum on the landing is cut off by its container. Find what clips it (overflow, mask or height) and fix it so the full fade shows. src/components/landing/word-drum.tsx and its parent only.
2. **Command list ticks.** The Command list (Cmd K and the Command piece) scrolls with António's scroll ticks, as Scroll Progress does, instead of a stock scrollbar.
3. **Message Scroller ticks.** Same treatment.
4. **Scroll Area ticks.** Scroll Area shows António's ticks instead of the stock bar. Keep a horizontal Scroll Area working.
5. **Tabs preview jump.** On /library/tabs, switching Overview, Pieces and Tokens makes the tab bar and panel jump sideways because the wrapper takes each panel's width while centred. Give the demo a fixed width so nothing moves. Check every other demo that centres content of changing width (Accordion, Collapsible, Toggle Group, Segmented Control later) and fix any that jump the same way; list them.
6. **Toast icons.** Each toast variant's icon takes its status colour (success, info, warning, error) from António's status tokens. Icon only; the rest of the toast stays as it is. Demo shows all four.
7. **Toggle Group corners.** In a joined outline group, the selected item's highlight follows the cell shape: square where cells meet, António's corner only on the outer ends. No gaps at the corners. Also write the one-line description so its job is clear next to Segmented Control: a row of on and off buttons where several can be on (formatting, filters).
8. **Nav item.** Sorted alphabetically in the sidebar and Library list. Demo adds: leading icon, trailing count, trailing text, nested child items under a parent, active and hover states. Use the same Nav item inside the Sidebar demo so both match.
9. **Sidebar rows.** A small gap between stacked menu rows so active and hovered rows never touch: the smallest step on António's spacing scale. In the Sidebar component, so every sidebar gets it.
10. **Textarea.** Two clear modes in the demo: fixed (a stable minimum height, manual resize handle) and auto grow (starts at the same minimum, grows with content to a set maximum then scrolls with ticks, no resize handle). No jitter when typing or deleting.
11. **Table.** Demo adds a footer row with totals, numbers right aligned with tabular figures, row hover, and a selected row. Base Table only; Data Table comes in Part 3.

## Part 2: forms (13 pieces)
| Piece | Build | Must show |
|---|---|---|
| Date Picker | shadcn recipe: Popover + Calendar + Button or Input Group | single date, date range, with presets, disabled dates, label inside the field |
| Time Picker | Input Group with hour and minute segments, keyboard arrows step them; Date Time Picker combines it with Date Picker | 24 hour default, 12 hour option, step of 15 minutes, invalid state |
| Number Field | Base UI NumberField in an Input Group | steppers, min and max, step, currency variant (prefix symbol, locale decimals), percentage suffix, disabled, invalid |
| Password Input | Input Group variant | show and hide button, strength hint under the field, invalid |
| Search Input | Input Group variant | search icon, clear button once filled, loading state, Cmd K hint key cap |
| Tags Input | Base UI Combobox, multiple, with removable chips | type and press Enter to add, Backspace removes last, max count, with suggestions (multi select) |
| Autocomplete | Base UI Autocomplete | free text kept, suggestions filter as you type, empty result line, highlight of the matched text |
| File Upload | Native input plus a drop zone, composed from António pieces | drop zone idle, drag over, file list with size and remove, upload progress per file, error per file, single file compact button |
| Form and Fieldset | Base UI Form and Fieldset with António's Field | a full form: legend, grouped fields, help text, inline errors on submit, submit and cancel actions |
| Segmented Control | Toggle Group, single, on a filled track with the moving highlight | text, icon and text, icon only, full width, two sizes if António has two control sizes |
| Range Slider | Slider with two thumbs, keeping Slider C's spring, ticks and value tags | min and max values, minimum gap between thumbs |
| Rating | Radio group under the hood | five marks, read only, half values in read only, keyboard arrows |
| Inline Edit | Text that becomes an Input on click or Enter | title size and body size, Enter saves, Escape cancels, saving and error states |
Group: Inputs. PIN entry is Input OTP, already in; do not add it.

## Part 3: data and display (8 pieces)
| Piece | Build | Must show |
|---|---|---|
| Data Table | shadcn Data Table recipe with @tanstack/react-table, on António's Table | sorting, column filter with a Search Input, row selection with Checkbox, column visibility menu, pagination, empty state using Empty, row actions menu |
| Description List | dl markup, composed | vertical and two column layouts, label and value pairs, copyable value, a value with a Badge |
| Stat Card | Card | label, value with tabular figures, change up and down with status colour on the change only, optional sparkline from Chart |
| Timeline | composed list | activity feed with avatar, action, time; status changes with Status Dot; grouped by day |
| Diff | composed | text before and after, inline and side by side, value change (old struck through, new beside it) |
| Tree View | Collapsible rows with the ARIA tree pattern | nested folders and files, expand and collapse, selected row, keyboard arrows and Home and End, with icons |
| Lightbox | Dialog | image full size with previous and next, caption, Escape closes, a PDF page shown the same way |
| Truncate | composed | line clamp with Show more and Show less, single line truncate with Tooltip showing the full text |
Groups: Display, except Data Table in Display too.

## Part 4: app chrome and utility (14 pieces)
| Piece | Build | Must show |
|---|---|---|
| Page Header | composed: Breadcrumb, title, subtitle, action slot | with and without breadcrumb, primary and secondary actions, actions collapsing into a menu on phone width |
| Filter Bar | composed: Badge chips, Popover filters | active filter chips with remove, add filter, Clear all |
| Action Bar | composed, floating at the bottom of its container | appears when rows are selected, count, two actions and a menu, close clears selection |
| Split View | Resizable as it is now | list pane and detail pane, selected item, empty detail state |
| Banner | composed | full width notice, info and warning tones on the icon only, with action, dismissible |
| Confirm Popover | Popover | delete confirmation with Cancel and a destructive button, focus lands on Cancel |
| Toolbar | Base UI Toolbar with António buttons and Toggle Group | formatting toolbar, separators, a menu button, keyboard arrows between items |
| Stepper | composed | horizontal and vertical, done, current, upcoming, error step, with descriptions |
| Link | styled anchor | inline in text, standalone with arrow, external with icon, visited not styled differently |
| Copy Button | Button with icon swap | icon only and with text, copied state for a moment, Snippet: a one line command with copy |
| Status Dot | composed | the four status tones, neutral, with label, pulsing only if CLAUDE.md motion allows (it does not: no pulse) |
| Meter | Base UI Meter | storage used, quota with label and value, thresholds that change tone at high use |
| Separator with label | Separator variant | centred label, start aligned label, vertical separator unchanged |
| Error State | sibling to Empty, same layout | panel failure with retry, full page failure, not found |
Groups: Layout, Navigation, Feedback or Actions, whichever fits each best.

---

## Do NOT
- No changes to the landing beyond Part 1 item 1, the Foundations pages, the site header or the motion variables.
- No page transitions, Spinner, Resizable, Sheet or Genie work. Those wait for Rui's picks.
- No new packages except @tanstack/react-table.
- No merge, push or remote changes.

## Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Change seems to do nothing | stale .next | delete .next, rebuild |
| Piece missing from sidebar or Cmd K | not in pieces.tsx or wrong group | add the entry with a group from the groups list |
| Icon import fails | lucide import from a shadcn recipe | swap to @/components/icons |
| Night text too bright | raw white or a light grey literal | use the Night text tokens |
| Demo jumps when its state changes | centred wrapper with changing width | fixed width on the demo box |
| Screenshot shows the stock scrollbar | the piece wraps its own overflow | use Scroll Area with ticks |

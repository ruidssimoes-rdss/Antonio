# Report: Fix 03 Part 2, site layout, landing, tags (notes 1, 74 to 77, open questions)

Branch fix-03. Production build and type-check clean. Checked on `next start` at port 3240 (3210 and 3212 left alone).
Sheets: screenshots/fix03/part2/part2-sheet-day.png and part2-sheet-night.png (3476px tall, one each). Scripts and raw results beside them: shoot.py, table.py, keys.py, sheet.py, checks.json, keys.json.

## 1. Landing release bar (note 1)
"Release 1.0 lands on 4 December." and "Read the changelog" are gone (the dead `href="#"` link with them). "Browse components" is now "Open library" (still /library). The bar is the 1.0 tile, Open library and Search, with 10px padding and 10px between every item, so it sits even on all sides. It no longer wraps on phones: it is narrow enough to fit at 390.

## 2. Piece pages below 1280 (74)
The workbench's side by side layout moved from 1024 to 1280 (`lg` to `xl` in workbench.tsx, and the shell's bottom padding that goes with it). Below 1280 the code panel sits under the stage, and a closed code panel is simply gone, as it was below 1024 before. Applies to Library, Foundations and Motion pages (they share it). Data Table at 1180 and 1024: the table fits inside the stage, nothing clipped, no sideways page scroll (checked by measuring the frame against the stage).

## 3. Landing below 1024 (75)
The mountain panel stops being fixed below 1024: it follows the text (hero, release bar, credit) in the page flow, full width of the text column (24px in, 40px from 640), at 7 wide to 10 tall, the shape it has on a 1920 by 1080 window. The text column loses the right padding it kept for the old 10px and 80px strips. Checked at 820 by 1180 and 390 by 844, Day and Night, no sideways overflow. From 1024 nothing changed.

## 4. Touch (76)
On devices without hover (`@media (hover: none)`):
- Header dock: each item shows its name beside its icon. Below 640 only the current section shows its name, so the dock fits a phone between the wordmark and search (measured at 390: no overlap). The tooltip with its hint is not needed there.
- Inline Edit: the pencil that says a value can be edited shows all the time (it only showed on hover).
- Sidebar piece: menu actions set to show on hover show all the time.
- Already fine, no change: Code Block's copy button (already shows on coarse pointers); Library list and plate arrows and grid tile rings (decoration, links work on tap); fluid hover (Part 1 already turns it off on touch).
- Not needed on touch: tooltips on the workbench and Library view switch buttons (each has an aria-label and a clear icon). Tooltip and Hover Card pieces are hover by nature and are left as they are.

## 5. Cobalt token
`--cobalt` and `--color-cobalt` in globals.css. Day `oklch(0.597 0.219 263)` (#3373FF). Night `oklch(0.70 0.15 263)` (#6c9cfb), same hue, under the Night ceiling, 6.1:1 on the Night background, 5.2:1 on its own 10% fill. Foundations Colour lists it as a role ("Look here, nothing is wrong: today in calendars, New and Updated tags.").

## 6. New and Updated tags (77)
- Badge variant `new`: cobalt text on `bg-cobalt/10`, text-xs, weight 500, the Badge's pill corner.
- Data: pieces.tsx entries carry `added` or `updated` (yyyy-mm-dd); Motion behaviours carry `added`; Foundations carry `updated`; the three overviews carry theirs in their layouts and in Cmd K's page list. src/lib/changes.ts works out the tag (New wins while it lasts, then Updated, 30 days each); src/components/change-tag.tsx draws it.
- Shown in: section sidebar rows (right end), Library list rows and grid tiles (after the name), Cmd K results in the header and on the landing (after the name).
- New (36 pieces): Nav item (27 Nov); the 13 Batch 01 Part 2 and 8 Part 3 pieces (27 Nov); the 14 Part 4 pieces (28 Nov). Motion overview and its 12 pages (28 Nov).
- Updated, 27 Nov: Accordion, Trace, Tabs, Command, Scroll Area, Sidebar, Table, Checkbox (all later moved to 28 Nov if Fix 03 touched them).
- Updated, 28 Nov: Message Scroller, Textarea, Toast, Spinner, Resizable, Dropdown Menu, Menubar, Popover, Select, Combobox, Toggle Group, Bubble, Navigation Menu, Progress, Skeleton, Sheet, Attachment, Input Group, Marker (their demos show a spinner, now Dots); Fix 03: Context Menu, Badge, Scroll Progress, plus the Fix 03 Part 1 pieces; Library overview, Foundations overview, Foundations Colour.
- 30 tagged Updated and 36 New in the Library (66 of 99).

## 7. Open questions, Claude's calls
- 52: Genie stays on Dropdown submenus. No change.
- 63: Replay keeps flipping the whole site. No change.
- 59: four rows added to the Curves and timings table, each name a Link to its page: Genie (about 450, springs), Page transitions (100, 300), Resizable (300 hold, 2s replace), Spinners (700 to 1400, 3s under reduced motion). Bars now stop at 700 so Spinners' 1400 fits the column.
- 73: Scroll Progress has its own icon, iconmcp `scroll-depth` (a frame, a down arrow, a short bar at the side), vendored as ScrollDepthIcon. Scroll Area keeps the mouse icon.

## Checks
- 24 page loads (12 pages, Day and Night): all 200, no console errors.
- Keyboard: landing Tab goes Open library, Search, out; dock Tab walks Library, Foundations, Motion, Search; table links Tab in order and Enter opens the page.
- Cmd K still matches on names only: typing "new" finds nothing (the tag text is not searchable).
- Reduced motion: nothing in this part moves; loaded with reduced motion, no errors.

## Calls I made
- Kept the 1.0 tile in the release bar as the version mark; the brief removed only the sentence and link.
- Mountain panel below 1024 is 7 wide to 10 tall and aligned with the text's side margins, not the 12px edge it has from 1024.
- On a phone with touch, only the current dock item shows its name; all three do not fit at 390.
- Tag placement: right end of sidebar rows; right after the name in the Library list, grid and Cmd K.
- Tags clear in the browser: built pages carry the tag for anything with a date, and the browser drops it once its 30 days are over (the build cannot read today's date with cache components on). So once a tag has expired, it still shows for a moment on load until the page's scripts run, on every build, until its date is removed from the data. Removing old dates now and then is the fix if that flash matters.
- In the Library list, long names with a tag now truncate ("Message Scr…", "Navigation M…", "Separator with la…"). Alternative if Rui prefers: a small cobalt dot instead of the word in the list only.
- Updated includes pieces whose only visible change was demo or description copy (Bubble, Navigation Menu, Progress, Skeleton, Sheet, Textarea) and the spinner callers (Attachment, Input Group, Marker). Left out: Calendar (keyboard only), Separator (its page looks the same), Switch, Slider, Tooltip (internal hook only).
- Foundations Colour's line "red is the only hue" was no longer true; now "Every token is a step on it, except the few that carry a hue: red, the status colours and cobalt." The Colour table's "Red" label now checks the hue, so cobalt is not called red; long oklch values wrap.
- Cmd K items now set their value to the name, so the tag text is not searched.

## Worth knowing
- Day cobalt #3373FF is 4.1:1 on the Day background and 3.6:1 on its 10% fill, under the 4.5:1 for small text. Kept exactly as Rui gave it. If the tags should pass, Day `oklch(0.55 0.219 263)` reads at about 4.9:1 and looks close.

## Skipped or uncertain
- Touch was emulated in Chromium (hover none, coarse pointer), not on a real device.
- Unrelated, noticed, not touched: lint flags Part 1's sidebar filter (setState inside an effect) and an aria-hidden on a role none element in the Library list; the Data Table demo's "Updated" header sits slightly off its column; "on TanStack Table" in the Data Table description (Part 5's sweep).

## Icon swaps
- Scroll Progress: MouseScrollIcon to ScrollDepthIcon (new, iconmcp `scroll-depth`).

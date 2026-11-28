# Fix 03: Rui's notes on Batch 01 and 02, the sizes fixes, New and Updated tags, the Maré copy world, Safari and Firefox

## How this runs
Six parts, each run by its own headless session, one after another. Your prompt names the part you do. Do that part only, then stop.
- Branch: `fix-03`. Part 1 creates it off main (main is at 71d7507, Batch 02 merged and live). Parts 2 to 6 continue on it.
- Commit at the end of your part with a plain message (no attribution lines). Never merge, push or touch remotes.
- If the build fails and you cannot fix it inside your part's scope, commit what builds, write the report with FAILED as its first line, and stop.
- Rui asked for everything below (his notes 28 Nov 09:54 on claude/REVIEW-LIST numbers, plus items 74 to 77 he already agreed). It counts as a screen needing it.
- Ports 3210 and 3212 hold stale `next start` servers. Leave them; use another port. The dev server stalls on this drive: check with a production build and `next start`.
- No em dashes or en dashes anywhere: copy, comments, reports.
- Any new copy you write in Parts 1 to 4 already follows "The Maré world" below, so Part 5 has less to redo.

## Read first (every part)
- CLAUDE.md, src/app/globals.css, the top 20 lines of CHANGELOG.md.
- docs/briefs/BRIEF-batch-01.md section "Rules for every piece" (all ten rules apply; rule 9: no new packages), and docs/briefs/BRIEF-batch-02.md sections "Checks at the end of every part" (screenshot method, sheets, frame strips).
- The reports of the parts before yours in this run (docs/briefs/REPORT-fix03-part<N>.md).
- The premium-ui skill if it is installed.

## Checks at the end of every part
- `npm run build` and type-check clean. Delete .next first if a change seems to do nothing.
- Every new or changed page returns 200 and renders in Day and Night with no console errors.
- Keyboard pass on everything new or changed that takes input: Tab in, operate, Tab out.
- Reduced motion pass (emulate prefers-reduced-motion) on everything that moves.
- Screenshots at 1920 wide, Day and Night, method in screenshots/motion02/shoot.py, saved to screenshots/fix03/part<N>/. Sheets `part<N>-sheet-day.png` and `part<N>-sheet-night.png`: tiles cropped to what changed (the stage, or the sidebar, or the header), named with the note number (for example "9 Nav hover"), at most three tiles per row. Keep each sheet under 8000px tall; split into `-a`, `-b` if needed.
- Anything that moves: a frame strip in the sheet, three frames (start, middle, settled) at set times after the trigger.
- One dated line at the top of CHANGELOG.md for your part.
- Report: docs/briefs/REPORT-fix03-part<N>.md: what was built or fixed per note number, **Calls I made** (every decision with no precedent, one line each, so Rui can overrule), skipped or uncertain items, icon swaps.

## The Maré world (all example content, every part)
All example content in demos, code samples, Foundations specimens and Motion stages lives in one fictional company. Site copy that describes António itself (landing, section intros, piece descriptions) stays about António.
- **Maré** is a small Lisbon company with one product, the Maré app (web and iOS): people book surf lessons at schools along the Portuguese coast.
- **António Ferreira** is Head of Product. Team: Inês Carvalho (design lead), Tiago Mendes (engineering lead), Beatriz Lopes (operations), Rafael Sousa (support), Joana Ribeiro (marketing), Miguel Costa (surf instructor, Ericeira). Use these names; add others only if a demo needs more rows, Portuguese names, invented.
- **Places:** Ericeira, Peniche (Baleal), Costa da Caparica, Carcavelos, Nazaré, Sagres. Office in Lisbon, Santos.
- **Things:** bookings, lessons (Beginner, Improver, Private), instructors, boards and wetsuits, tide and swell, weather holds, payouts to schools, invoices, refunds, releases of the Maré app (Maré 2.4 is in review, tag due Fri 4 Dec), support tickets, a repo `mare-app` with folders like `app/bookings`, `app/schools`, `lib/tides`.
- **Format:** UI copy in English. Money as €1,240.00. Dates around late November and December 2026, times in Lisbon time, 24 hour clock. Portuguese only for names and places, always European Portuguese.
- **Never** in copy, examples or code samples: shadcn, Radix, Base UI, Tailwind, Vercel, TanStack, lucide, cmdk, Next.js or any other outside library, company or real brand. Import paths in code samples stay (`@/components/ui/button`); install commands that name an outside tool go.
- Part 5 adds one line to CLAUDE.md naming this world so future work follows it.

## The cobalt token (Parts 2 and 3 use it)
Rui's blue accent is #3373FF. Part 2 adds `--cobalt` (and `--color-cobalt`) to globals.css: Day #3373FF as oklch; Night the same hue lifted to sit under the Night ceiling and pass 4.5:1 on the Night background. It is an accent for "look here, nothing is wrong": today in calendars and the New and Updated tags. `--info` stays the status colour. Foundations Colour lists it.

---

## Part 1: fluid hover everywhere (note 9), real links (side note), nav filter (side note)
1. **Fluid hover, native to António (note 9).** Today menus and Toggle Group glide (src/components/ui/use-glide-highlight.ts) but nav rows, the Sidebar, list rows and others use a plain `hover:bg-*` fill that blinks on and off at every gap. Rui finds that too snappy. Reference he gave: fluidfunctionalism.com/docs/sidebar and /docs/fluid-hover: one highlight per list glides from row to row under the pointer instead of blinking.
   - Extend the existing hook into the one fluid hover for António (keep one file; rename to use-fluid-hover.ts if the name no longer fits, update every import, no stale copy). One highlight element per list, moved by transform only; width and height animate only between rows of different sizes.
   - Pointer: lights the row nearest the pointer along the list's axis (y for lists, x for strips), so the 2px gaps and padding never go dark. Enters fresh: on pointer entry it fades in on the row under the pointer, with no slide from where it last was. Leaves: fades out over `--duration-overlay`. Disabled rows are skipped. A divider or group label ends a list: the highlight never crosses into the next group.
   - Keyboard: focus moving through rows moves the highlight too (menus keep data-highlighted as today).
   - Travel: retargets from its current position and speed when the pointer moves on mid travel. Timing on António's variables: start from `--duration-quick` on `--ease-drum` and tune by eye until it glides without lagging behind the pointer; report the final values and, if a new motion variable is needed, add it to globals.css next to the others.
   - The active row keeps its own selected fill underneath; the glide is a separate layer on top of the fill and below the text.
   - Touch (`hover: none`): no hover highlight. Reduced motion: the highlight appears on the row under the pointer with a fade, no travel.
   - Apply it, removing the plain hover fill from each: the site sidebars (Library, Foundations, Motion), Nav Item, Sidebar piece, Library list view rows, Dropdown Menu, Menubar, Context Menu, Select, Combobox, Autocomplete, Tags Input suggestions, Command and Cmd K, Navigation Menu, Tabs (hover across the tab strip, axis x), Toggle Group and Segmented Control hover, Tree View, header dock. Not on table rows that do nothing on click, not on Library grid tiles (Batch 03 handles those).
   - CLAUDE.md: add one sentence to the "Motion:" line: "Lists share one fluid hover: a single highlight glides to the row nearest the pointer; touch has none, reduced motion fades it in place."
   - /motion/moving-highlight: Replay shows the glide down a nav list and across a tab strip; Used by lists every piece above.
2. **Real links (side note).** Right click "Open in new tab" and Cmd or Ctrl click must work on every navigating element: site sidebar rows, Library grid tiles and list rows, header dock tabs (src/components/site-header-bar.tsx pushes the route from a toggle group: make them links), Foundations and Motion plates, piece prev and next, breadcrumbs, landing buttons. Each is a real `<a href>` (Next Link). Then find why Cmd click fails even where a Link already exists (suspects: the page transition code in src/app/page-transition.tsx, a click handler that calls preventDefault, or an overlay above the link) and fix it so modified clicks, middle click and right click behave as the browser's own, and plain clicks keep the page transitions. Cmd K results: Cmd+Enter opens the result in a new tab. Check with Playwright: for each element type, Cmd click opens a new page with the right URL, and the context menu target is an anchor.
3. **Nav filter (side note).** A filter field at the top of each section sidebar (Library, Foundations, Motion), separate from Cmd K.
   - Input piece, small size, search icon, placeholder "Filter", a clear button once it has text.
   - Filters the rows as typed: name contains the text, case and accent insensitive. Groups with no match hide, with their label. No match: one quiet line "No matches".
   - Enter opens the first match. Esc clears; a second Esc leaves the field. Arrow Down moves focus into the rows.
   - The filter stays while moving between pages of the same section (session storage), so Rui can walk through matches; it clears when he changes section or clears it.
   - Sticky at the top of the sidebar while the rows scroll under it, on the sidebar's background.
Scope: src/components/, src/app/ (sidebars, shell, header, page transition, motion page), CLAUDE.md (that one sentence), CHANGELOG.md, report, screenshots. Sheet: nav hover frame strip Day and Night, menu, tabs, a reduced motion pair; filter empty, typing, no matches; a note listing the link checks and their results.

## Part 2: site layout, landing, tags (notes 1, 74 to 77, open questions)
1. **Landing release bar (note 1).** Remove the sentence "Release 1.0 lands on 4 December." and the "Read the changelog" link. Rename "Browse components" to "Open library" (it opens /library). The bar stays balanced with what is left.
2. **Piece pages below 1280 wide (74).** The code panel moves under the stage instead of beside it. Wide demos (Data Table) no longer clip.
3. **Landing below 1024 wide (75).** Phone layout: text first, mountain art full width under it at its natural proportion.
4. **Touch (76).** Nothing relies on hover alone. On devices without hover the header dock shows each item's name beside its icon. Hints and other hover only extras either show on tap or are not needed; list what you changed.
5. **Cobalt token.** As in "The cobalt token" above.
6. **New and Updated tags (77).** Exactly as claude/REVIEW-LIST item 77 (copied here): a Badge variant `new` (text-xs, weight 500, António's pill corner), cobalt text on 10% cobalt fill (use `--cobalt`, not `--info`; Rui gave the colour). Driven by data: each entry in src/app/library/pieces.tsx and the Motion and Foundations lists gets `added` or `updated` with a date; the tag shows for 30 days after that date, then clears itself. New: the 35 Batch 01 pieces, Nav Item, the Motion tab and its 12 pages. Updated: every existing piece with a visible change in Batch 01 or 02 (take the full list from REPORT-batch01-part1.md to part4.md and REPORT-batch02-part1.md to part4.md) and the Foundations overview. Shows in the sidebar row, the Library list and grid tiles, and Cmd K results. Night under the Night ceiling. Items changed in this run (Fix 03) get `updated` with today's date too.
7. **Open questions, Claude's calls:** keep the Genie on Dropdown submenus (52); keep Replay flipping the whole site (63); add rows for Genie, Spinners, Resizable and Page transitions to the Curves and timings table, each linking to its own page (59); give Scroll Progress its own icon through iconmcp (73).
Scope: src/components/, src/app/, globals.css (cobalt), pieces data, CHANGELOG.md, report, screenshots. Sheet: landing bar Day and Night; piece page at 1180 and 1024; landing at 820 portrait; dock on touch (emulated); tags in sidebar, grid, list and Cmd K; Curves table; Scroll Progress icon.

## Part 3: piece fixes (notes 7, 13, 14, 22, 30)
1. **Toast (7).** The loading toast uses the Spinner `bars` variant instead of Dots. Spinner's default stays Dots elsewhere.
2. **Today in calendars (13).** In the Calendar piece, so Date Picker, Date Field, range pickers and anything built on it get it: today's number in `--cobalt`, weight 500, with a small cobalt dot centred under it. Hover keeps the plain hover shade (and the fluid hover where it applies). Selected today: the selected fill, dot in the selected text colour. Today inside a range: dot stays. The demo shows a month where today is visible, plus one selected day that is not today.
3. **Time picker step (14).** Typing stays the only input method; no scroller. Add a `step` prop in minutes (1, 5, 10, 15, 30 or 60; default 15). Arrow Up and Down change the time by the step; a typed time rounds to the nearest step when the field loses focus; any list of times uses the step. The demo keeps the 15 minute example and adds a second labelled "Every 5 minutes". Code sample shows `step`.
4. **Segmented Control small (22).** The small size's pills get inner side padding so the selected pill never touches its text. Check every size and the icon only case.
5. **Diff in Night (30).** Added and removed colours are too dim in Night: raise them one clear step (fills and their text), still under the Night ceiling, text at least 4.5:1 on its fill. Day unchanged. Show before and after in the sheet.
Scope: those pieces in src/components/ui/, their demos and pieces.tsx samples, CHANGELOG.md, report, screenshots.

## Part 4: Data Table (26) and Toolbar dock (40)
1. **Data Table (26).** In src/components/ui/data-table.tsx (or wherever the piece lives), so every data table gets it.
   - **Defaults for every table:** resizable columns (drag the header edge; double click fits the content; a minimum width; the edge is focusable and Arrow keys resize by 8px); a "Columns" control in the table's toolbar (a menu with a checkbox per column, at least one stays on); drag a header to reorder (the other headers make room on `--duration-move`, a clear drop marker; reduced motion: no shifting, just the marker). With an `id`, widths, order and hidden columns persist in localStorage (try/catch), like Resizable.
   - **Header menu:** clicking a header (a button; Enter or Space too) opens a Dropdown Menu (with the Genie) in four groups with separators:
     1. Ascending, Descending, No sorting, a check on the current one.
     2. Filter column: shows a small filter field for that column under the header row, focused; typing filters; Esc or its clear button removes it. A filtered column shows a small dot in its header.
     3. Move right, Move left, Move to right end, Move to left end, each disabled where it cannot apply.
     4. Hide column.
     Icons through iconmcp for every item. The sort state shows as an arrow in the header.
   - **New variant: icons in the header row.** Each column header has a small leading icon for its kind (text, number, date, status, person). Shown as its own demo on the page.
   - Demo data: Maré bookings (student, school, lesson, date, instructor, status, amount). Code samples match.
2. **Toolbar dock (40).** A `variant="dock"` on Toolbar.
   - Subtle magnification by pointer position along the row: the button under the pointer grows to about 1.25 and lifts 4px; its neighbours about 1.1 and 2px; the next pair about 1.04; a smooth falloff by distance, not steps. Grows from the bottom edge. Buttons never overlap: the row may widen a little while hovered, centred, and settles back when the pointer leaves on a spring or `--duration-move` on `--ease-drum`.
   - Keyboard focus gives the focused button the hovered size. Tooltip with the label above the hovered button, as the header dock does.
   - Touch and reduced motion: no magnification, plain hover and press states.
   - Demo: a Maré dock (Bookings, Schools, Instructors, Payouts, Messages, Settings) beside the existing toolbar demo. A frame strip in the sheet.
Scope: data-table, toolbar and their demos and samples, any shared piece they need (Dropdown Menu items, Checkbox), CHANGELOG.md, report, screenshots.

## Part 5: copy, one world (side note)
1. Find every mention of shadcn, Radix, Base UI, Tailwind, Vercel, TanStack, lucide, cmdk, Next.js and other outside libraries, sources or brands in site copy, piece descriptions, demos, code samples (install commands and comments included), Foundations, Motion pages, the landing, metadata and the README's site text. Remove or reword each. Keep code that must name them to work (package imports inside src/components/ui, globals.css imports, config files). List every change in the report.
2. Rewrite all example content to "The Maré world": every demo in src/app/library/demos/, samples in pieces.tsx, Foundations specimens, Motion stages, Cmd K examples. Replace mixed or library flavoured examples ("Release 1.0" of António inside demos becomes the Maré 2.4 release, settings and tokens examples become Maré ones). Keep each demo's purpose and layout; only words, names and numbers change. Keep the pronoun rule (no I, me, my, you, your).
3. Add to CLAUDE.md, in its copy rules: "Example content lives in one world: Maré, a Lisbon company whose app books surf lessons; António Ferreira is Head of Product. Never name outside libraries or brands in copy or examples."
Scope: copy and example data only, plus that CLAUDE.md line. No layout or behaviour changes. Sheet: ten varied demos Day only, before and after side by side.

## Part 6: Safari and Firefox
1. Install Playwright's webkit and firefox if missing. Run every page in claude/REVIEW-LIST items 1 to 77 plus everything changed in Parts 1 to 5 in both, at 1920 and at 1180, Day and Night: status 200, no console errors, nothing clipped or overflowing sideways.
2. Exercise the moving parts in each browser: page transitions (and the no View Transitions fallback), Genie on a menu and a select, fluid hover on the nav and a menu, Ticks scrolling, Resizable learning, Slider and Switch springs, Day and Night switch, the dock magnification, Data Table resize and drag, nav filter, Cmd click on a nav row.
3. Fix what breaks with the smallest change that leaves Chrome identical. Anything not fixable in this part goes in the report with a screenshot.
4. Sheet: one tile per browser per moving part that differed, plus a table in the report: feature, Chrome, Safari, Firefox, fixed or open.
Scope: any file the fixes need, CHANGELOG.md, report, screenshots.

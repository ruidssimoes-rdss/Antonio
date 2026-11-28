# Report: Fix 03 Part 1, fluid hover (note 9), real links, nav filter

Branch fix-03. Production build and type-check clean. Checked on `next start` at port 3230 (3210 and 3212 left alone).
Sheets: screenshots/fix03/part1/part1-sheet-day-a.png, -day-b.png, -night-a.png, -night-b.png (split to stay under 8000px). Scripts and raw results sit beside them (shoot.py, hover_checks.py, links.py, sweep.py, sheet.py, *.json).

## 1. Fluid hover (note 9)

**The hook.** src/components/ui/use-glide-highlight.ts is now src/components/ui/use-fluid-hover.ts (`useFluidHover`, plus `fluidMark` for the mark's base classes and `motionMs`, unchanged). Every import updated; no copy of the old file left. One mark element per list, moved by `translate` only; width and height transition too, so they only visibly change between rows of different sizes. It works two ways:
- `rows`: pointer driven. Lights the row nearest the pointer along the list's axis (y for lists, x for strips, both for grids), so the 2px gaps and the padding never go dark. On entering a list it is placed on the row under the pointer unseen and fades in (150), with no slide from where it last was; leaving fades it out (100). Focus moving through the rows (keyboard, `:focus-visible`) moves it too. Disabled rows are skipped. Rows inside a nested list belong to that list, and the mark never travels across a divider or group label (it jumps instead).
- `follow`: sits on the row the piece marks (menus keep `data-highlighted`, Toggle Group `data-pressed`, the dock `aria-current`, Command `aria-selected`). In menus, while the pointer is still in the paper with nothing highlighted, it holds the last row so the gaps stay lit.
- Touch: pointer events of type touch and `(hover: none)` are ignored, so no hover highlight. Reduced motion (the Mac setting or a Motion stage's switch): no travel, the mark appears on its row and fades.

**Timing.** Kept at `--duration-quick` (150) on `--ease-drum`; no new motion variable. Traced in the browser: about 75 percent of the way after 40ms, settled at 150, so it does not trail the pointer. A move mid travel starts from where the mark is (CSS transitions retarget from the current position); the speed restarts on the drum curve, which starts fast, rather than carrying over exactly.

**Bug found and fixed on the way.** The old hook set the new position before the transition, so the browser jumped on the first move after a highlight appeared (the first row change after opening a menu jumped instead of gliding). The transition now goes on first.

**Applied to, plain hover fill removed from each:**
- Site sidebars (Library, Foundations, Motion): two lists, Overview and the pages, each with its own highlight.
- Nav Item: new `NavList` container in nav-item.tsx holds the rows and the highlight; demo and code sample use it.
- Sidebar piece: each `SidebarMenu` is one list (buttons, sub buttons and Nav items).
- Library list view: one highlight over the grid, nearest row in both directions.
- Dropdown Menu, Context Menu, Menubar menus (shared `useMenuGlide`), Menubar's trigger strip (x).
- Select, Combobox, Autocomplete, Tags Input suggestions (via Combobox): the menus' highlight.
- Command and Cmd K: follows the selected row, no fade (it marks the row Enter picks).
- Navigation Menu: the bar (x) and each panel's links (both directions).
- Tabs: across the strip, under the indicator.
- Toggle Group (all, header dock style or not) and Segmented Control: hover under the pressed fill.
- Tree View: every visible row, nested ones included.
- Header dock.
- Not on table rows or Library grid tiles, as briefed.

**CLAUDE.md:** the sentence added to the Motion line as given.

**/motion/moving-highlight:** a nav list part added; Replay plays the tab and range picks as before, then runs a pointer down the nav list and across the tab strip. Code block shows the new hook. Used by lists every piece above, plus the Library list and the header.

**Checks (hover_checks.json, sweep.json):** pointer in the 2px gap keeps the highlight on; fresh entry lands on the new row (no slide); leaving fades it to 0; a touch pointer shows nothing; reduced motion is on the new row 16ms after a move with only an opacity transition; keyboard: Arrow Down from the filter focuses Overview, Tab moves on and the highlight follows. 24 pages, Day and Night (48 loads): all 200, no console errors.

## 2. Real links

- Header dock: was a Toggle Group pushing the route; now a `nav` of Next Links with `aria-current`, the selected fill gliding to the current section (300, drum) and the fluid hover on top of the strip. Tooltips kept.
- Cmd K (header and landing palette): items carry `data-href`; Cmd+Enter (Ctrl+Enter) opens the picked result in a new tab and leaves the palette open; plain Enter navigates as before. Built into the Command piece, so any item with `data-href` gets it.
- Already real anchors, unchanged: sidebar rows, Library list rows and grid tiles, Foundations and Motion plates, piece prev and next, landing button. Breadcrumbs appear only inside piece demos and render anchors.
- **Why Cmd click failed where a Link existed:** I could not reproduce it. Next's Link (16.4.6) leaves modified clicks to the browser, page-transition.tsx never handles clicks, and nothing sits over the links. On this build, in Chromium, every element below passes. The failures were most likely the dock (buttons, not links) and Cmd K (no links). If Rui sees it in Safari or Firefox, Part 6 runs the same test there (WebKit is not installed yet, so I could not).

Link checks (links.json, Playwright, Chromium, production build): right click lands on an anchor and is not cancelled / Cmd click opens a new tab with the right URL and the page stays / middle click opens a new tab / plain click navigates in place with the transition.

| Element | Result |
| --- | --- |
| Library sidebar row | PASS |
| Foundations sidebar row | PASS |
| Motion sidebar row | PASS |
| Library list row | PASS |
| Library grid tile | PASS |
| Header dock tab | PASS |
| Foundations plate | PASS |
| Motion plate | PASS |
| Piece next | PASS |
| Piece prev | PASS |
| Landing button | PASS |
| Cmd K, Cmd+Enter | PASS (new tab /library/tabs, palette page stays; plain Enter navigates) |

## 3. Nav filter

- Search Input piece (search icon, clear button once there is text) at the 28px control height, placeholder "Filter", label "Filter Library" (Foundations, Motion).
- Rows whose name contains the text, case and accent insensitive ("TÁBS" finds Tabs). A group with no match hides; no match at all shows "No matches".
- Enter opens the first match. Esc clears; a second Esc leaves the field. Arrow Down moves focus to the first row.
- Session storage with the section: kept across pages of a section and on reload, cleared on another section (checked: typed "Date", opened Date Picker, reloaded, still "Date"; Foundations empty; back in the Library empty).
- Sticky at the top of the sidebar on the page background; rows scroll under it.

## Calls I made
- The hover highlight sits under the rows, not on top of the active row's fill. On top, a muted highlight would lighten the selected row (muted is lighter than selected in Day); under it, the active row looks exactly as before and the highlight passes behind it. Rui's brief said on top; easy to flip if he prefers.
- Hover fills: each list keeps the hover colour it had (muted, sidebar accent, popover accent). Tabs on the default filled strip use the selected fill (the muted strip would hide muted); Segmented Control uses accent, between its track and its selected pill.
- Cmd K's highlight moved from muted to popover accent: muted equals the palette's paper in Night, so the selected row was invisible in Night before this change.
- Menus jump instead of gliding when the next row is across a divider or label (the "never crosses a group" rule applied to keyboard and pointer alike).
- Fade in on entering is 150 on the drum curve (content entering), fade out 100 on the even curve, as briefed.
- The filter sits where Overview sat, level with the page title; Overview now starts below it. When the rows scroll, the filter sticks 12px from the top.
- Combobox and Autocomplete lists scroll inside a new wrapper that holds the highlight, since their lists render rows from a function and cannot take an extra child.
- Navigation Menu now has "use client" (it uses the hook).
- The Motion stage nav list uses Maré rows (Bookings, Lessons, Schools, Instructors, Payouts).

## Skipped or uncertain
- Retargeting keeps position, not exact speed (see Timing).
- Safari and Firefox not tested here (Part 6).
- Overview's ViewSwitch (List or Grid) and the Library type filter button are not lists and keep their plain hover.
- Unrelated, noticed, not touched: "Not a shadcn piece." in the Nav item description and other library names in copy (Part 5's sweep).

## Icon swaps
None. No new icons.

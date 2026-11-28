# Report: Batch 03, site polish

Branch batch-03, six commits (one per part, in the order 1, 2, 4, 5, 6, 3). `npx tsc --noEmit` and `npm run build` clean. Checked on `next start` at port 3220 (3210 and 3212 left alone), Chromium.
ESLint: 3 errors and 4 warnings, the same 7 as at the branch start (004b743), none in a file this batch touched.
Sheets in screenshots/batch03/ (git-ignored, on disk only): batch03-header-lab.png, batch03-toggle.png, batch03-tiles-a.png and -b.png (split at 8000px), batch03-copy-prompt.png, batch03-reduced-motion.png. Scripts and raw results beside them: recon.py, lab.py, parts.py, tiles.py, wake.py, sheet.py and the .json files.

## 0. Recon

**Site header** (site-header-bar.tsx, site-header.tsx, theme-toggle.tsx, piece-search.tsx). The same at 1920 and 1440 except where noted.
- Header: 56 tall including a 1px bottom edge that always shows (inner row 55). Full bleed, 20px padding both sides. Sticky, z 40.
- Wordmark: plain text link, 48 by 16, at x 20, y 19.5. No box of its own, so it is 16 tall where the other controls are 28 or 30.
- Section switch (dock): absolutely centred on the window, 112 by 30 (1px border, 2px padding, three 34 by 24 segments, 2px gap). Centre at x 960 (1920) and 720 (1440), y 12.5.
- Search: outline button, 240 by 28 (an icon button below 768). Theme toggle: ghost icon button, 28 by 28. Gap between them 8. Toggle's right edge 20 from the window.
- So: four control heights (16, 30, 28, 28), and the gutter (20) differs from the page's (24, and at 1920 the content starts at 320, not 20).

**Library overview toolbar** (overview.tsx). Title row: "Library" (16 tall) at x 320 (1920) or 80 (1440) on the left, the List and Grid toggle (56 by 28, two 24 by 22 segments) on the right, at the content's right edge. 40 below it, the All Types filter (93 by 28).

**Tile** (tile.tsx). 240 wide at 1920 and 1440 (five columns, 20 gaps), 196 tall: 1px border, 4px padding, 10px corners; the well is 230 by 150 with 6px corners; label row 36. The well is inert. Icon 28, grows to 36 on hover or focus (motion-safe). One link covers the tile.

**Workbench toolbar** (workbench.tsx). Preview bar 44 tall, 12px sides: Day or Night (24), a separator, three width toggles (34 by 24), Code toggle at the right. Code panel bar 44 tall: "Code", Open in a new tab and Copy code (24 by 24, 2px apart). The code panel starts closed.

**Motion list** (motion.tsx). Twelve behaviours, in sidebar order: Curves and timings, Moving highlight, Springs, Genie, Day and Night, Page transitions, Drum, Tooltip drop in, Ticks ripple, Sidebar give back, Resizable snap, Spinners. Each has slug, name, added, icon, why, Art (still plate), Stage and code; the overview, sidebar and page order all read this one list.

**Reduced motion** (use-reduced-motion.ts). On when the Mac asks for it, or inside an element marked data-reduced-motion (a Motion stage with its switch on). `useReducedMotion()` while rendering, `prefersReducedMotion(element)` on an event, `ReducedMotionScope` and `useReducedMotionAttribute()` carry the scope into portalled popups. In CSS the motion-reduce and motion-safe variants in globals.css read both.

Nothing contradicted the brief.

## 1. Header lab
- /lab/header, not linked, `robots: noindex, nofollow` (checked in the page's meta). Three versions stacked, each at full window width in its own 560 tall scrolling frame over the real Library overview, and a Night switch at the top that sets the site theme, so all three follow.
- Every version is working: links, dock (fluid hover, selected fill on Library, names on touch), search and theme toggle. Cmd K belongs to A only (three dialogs opening at once would be wrong); B and C open their search by click. Checked: Cmd K opens one dialog, C's search opens its own.
- Measured live and printed under each version (same in Day and Night):

| | header | controls | gap | gutters 1920 | gutters 1440 | wordmark to title | toggle to page edge |
|---|---|---|---|---|---|---|---|
| A | 56 | 28, 28, 28, 28 | 8 | 24 / 24 | 24 / 24 | -296 (1920), -56 (1440) | 296, 56 |
| B | 56 | 28, 28, 28, 28 | 8 | 320 / 320 | 80 / 80 | 0 | 0 |
| C | 56 | 28, 28, 28, 28 | 8, 16 wordmark to sections | 320 / 320 | 80 / 80 | 0 | 0 |

  Sections centre on the window centre in A and B (0 off).
- Edge: transparent at the top of the frame, the border colour once the frame scrolls (checked in all 12 runs), 150 fade on the even curve, none with reduced motion.
- Keyboard: Tab goes wordmark, Library, Foundations, Motion, Search, theme toggle.
- The live header is unchanged. To keep it off the lab page it returns nothing on /lab paths (like the landing), `sections` is exported for the lab's dock, and PieceSearch gained an optional `hotkey` (default on).

## 2. Library toggle next to the filter
- The toggle sits 8 after All Types, on its row, centres level, at 1920, 1440, 1024 and 390, Day and Night. The title row holds only the title.
- Keyboard: Tab from the filter goes List, Grid; Enter on Grid switches and stores "grid". Same sizes, same behaviour, same stored choice.

## 3. Live tiles
- src/app/library/miniatures.tsx: the framework (`LiveTile`, `MiniatureWell`) and 99 miniatures, one per piece on main. Overview's grid uses `LiveTile`; a slug with no miniature falls back to the icon tile with its grow (ready for Batch 04's new pieces).
- The well: miniature at its natural size, scaled down to fit inside 16px (never above 1), centred, `aria-hidden`, pointer events off, inside the tile's existing inert well. Scaling waits for fonts and one frame, so pieces that measure themselves (Data Table's columns) measure at full size.
- Near the viewport only: mounts when the tile comes within 400px, then stays. At load at 1920, 30 of 99 mount; all after scrolling. List view mounts none (the grid is hidden).
- At rest nothing moves: CSS animations in the well are paused. Hover (mouse or pen) or keyboard focus wakes it; leaving remounts it at rest at once, no motion back. Checked on 12 tiles, Day and Night: all wake on hover and go back to rest on leave; Tab onto Switch wakes it, Tab away rests it, focus goes to the next tile's link (miniatures never take focus); reduced motion and touch: no wake.
- No miniature overflows its well (checked all 99). No popup or portal appears in the page. No console errors.
- Smallest scales: Date Picker 0.40, Calendar and Lightbox 0.45, Data Table 0.47, Split View 0.49, Drawer and Filter Bar 0.50 to 0.51. Most sit between 0.6 and 1.

**What wakes:** Accordion and Collapsible open; Action Bar picks a second row; Attachment shimmer; Calendar and Date Picker move the pick a day; Checkbox ticks; Switch flips (squish); Slider and Range Slider move (springs); Radio Group, Questionnaire, Tabs, Toggle Group, Segmented Control and Toolbar move their pick; Toggle presses; Progress, Meter and File Upload fill; Rating fills a star; Number Field steps; Password Input goes from Fair to Strong; Stepper and Pagination step; Nav item and Sidebar move the current row; Split View moves the pick; Trace opens its check; Input OTP takes a digit; Lightbox steps an image; Filter Bar picks a second option; Spinner and Marker spin; Skeleton pulses; Menu, Context Menu, Menubar, Select, Combobox, Autocomplete, Command and Navigation Menu glide their highlight one row. The rest are static (no natural motion).

**Drawn open (static, with the popup's own classes):** Dialog, Alert Dialog, Sheet, Drawer, Lightbox, Toast, Command, Menu, Context Menu, Menubar, Navigation Menu, Select, Combobox, Autocomplete, Popover, Hover Card, Tooltip, Confirm Popover, Date Picker, Filter Bar.

**Drawn rather than mounted, not overlays** (the real piece adds window listeners or timers on mount, or stays hidden in a well): Carousel, Resizable, Split View frame, Sidebar, Input OTP boxes, Menubar's bar, Nav item's list frame, Message Scroller.

## 4. Copy prompt
- In the code panel bar, before Copy code: an icon button, "Copy prompt" in its tooltip and label (iconmcp "prompt" icon, vendored as PromptIcon). Same done state as Copy code: a check and "Copied" for 1.5s. Keyboard Enter works.
- Built by src/app/library/prompt.ts from the entry's own fields, no edits to entries: "Build with the António <name>.", the import lines from its code, the use lines, the code sample without its imports, and the rule line. On Foundations and Motion pages, their one line summary (`why`) stands in for the use lines, and pieces with no imports (CSS samples) skip the Import block.
- The copied text for Button and Data Table is on the sheet, pasted under the toolbar.

## 5. Reduced motion page
- /motion/reduced-motion, last in the Motion list, the sidebar and the overview, with a still plate (the stage switch, on, "Reduced motion") and the iconmcp "pause-circle" icon (vendored as PauseCircleIcon).
- Summary line: "With reduced motion on, nothing travels, springs or slides; changes still fade so they stay visible."
- Stage, under the stage's own Replay and Reduced motion switch: Switch, Select (Genie), a Toggle Group highlight and a small page slide (Previous and Next, the site's slide rule), in a two by two grid; then "With Reduced motion on", thirteen rows: moving highlights, content entering and leaving, Genie, springs, Day and Night, page transitions, tooltip drop in, spinners, drum, scroll ticks, sidebar give back and resizes, sidebar scroll to the current page, Library tiles.
- Code panel: the hook (`useReducedMotion`, `prefersReducedMotion`) and the motion-reduce and motion-safe variants.
- Checked Day and Night, switch off and on: the scope turns on, Replay opens and closes the Select, no errors. With the Mac's setting on too.

## 6. Leftovers
- Sidebar filter: one class, `[[data-overflowing]_&]:pr-4`. While the list scrolls the field ends at 233, the rows at 233.
- Context Menu demo: the booking cards are focusable (`tabIndex 0`, the Focus E outline: 1.5px ring, 1px offset). Right click, Esc: focus is back on the card.

## Checks
- Every changed page 200 in Day and Night (List and Grid), no console errors: /library, /library/button, /library/data-table, /library/context-menu, /foundations, /foundations/colour, /motion, /motion/genie, /motion/reduced-motion, /lab/header, /.
- Keyboard pass: toggle, tiles, Copy prompt, lab headers (above). Reduced motion pass: tiles stay still, the Reduced motion page runs with the Mac's setting on.

## Calls I made
- Part order: committed 1, 2, 4, 5, 6, then 3, since Part 3 was the long one. CHANGELOG lines are one per part, newest on top.
- Lab A gutters are 24 (the page's own side padding), not the live 20, so on narrow windows the header lines up with the content too.
- Lab dock: segments 22 tall so the dock is 28 like every other control. Its look and behaviour are otherwise the live dock's.
- Lab theme switch sets the site theme rather than a lab-only class, so the three headers' own toggles and the switch agree.
- Part 2: with the toggle gone the title row is plain, so the filter row sits 12px higher, as on the Foundations and Motion overviews.
- Part 3: miniatures mount once near and stay mounted. Unmounting on the way out would add work while scrolling, which is the jank the brief warns about.
- Part 3: a woken miniature that changes size (Accordion opening) rescales to keep inside the well.
- Part 3: Message Scroller is drawn: the real viewport stays hidden until it has scrolled, which never happens in a well.
- Part 3: the miniatures were written by four parallel agents from one brief, then merged into the one file and checked on screen by me. I fixed Data Table's columns (the scale-after-fonts change) and Message Scroller.
- Part 4: Copy prompt is an icon button like every control in that bar, not a text button.
- Part 5: four examples in a two by two grid: four across in the stage's 640 is too tight for the Select and the page slide.

## Skipped or uncertain
- Spinner "plays once": a spinner has no single run, so it spins while woken and pauses on leave.
- Tree View stays still on wake: it only takes a starting set of open folders.
- Copy Button stays static: nothing but a real copy drives its done state.
- The Sheet miniature's backdrop is the sheet's own (black at 10%), copied as is.
- Tabs, Toggle Group, Toolbar, Tree View and Nav item rows use the shared fluid hover, which adds a scroll listener on the window when mounted. Kept, as it is the pieces' own code.
- Chart's miniature imports the chart parts directly, as its demo does; its bars' grow-in is off so nothing moves on mount.
- Chromium only.

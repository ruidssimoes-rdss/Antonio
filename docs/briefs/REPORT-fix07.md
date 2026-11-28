# Report: Fix 07, sidebar edge, popups follow the stage, landing buttons one size up

Branch fix-07. `npx tsc --noEmit` and `npm run build` clean. Checked on `next start` at port 3271 (3210 and 3212 left alone), Chromium.
Sheets: screenshots/fix07/fix07-sidebar.png, fix07-stage-popups-a.png and -b.png (split at 8000px), fix07-landing.png. Scripts and raw results beside them: measure.py, shoot.py, popups.py, sheet.py, shoot.json, popups.json. Screenshots are git-ignored, so on disk only.

## 0. Recon
**Sidebar (src/app/library/sidebar.tsx).** Only one sidebar file; Library, Foundations and Motion all use it through src/app/library/shell.tsx (no copies).
- Fluid hover: one `fluidMark` span per group of rows (`Rows`), driven by `useFluidHover({ rows: "a" })`. It measures the row it lands on (`offsetWidth`), so its width is the row's.
- Active row: its own `bg-selected` fill on the link, same box as the row.
- New and Updated mark: `ChangeTag` (src/components/change-tag.tsx), a Tooltip opened while its row is hovered or focused. Default side was top.
- Full name: `TruncateLine` (src/components/ui/truncate.tsx), Tooltip side top, centred, up to 384px wide.
- Ticks: `ScrollProgress` (src/components/ui/scroll-progress.tsx) around the sidebar, ticks `absolute right-1`, right aligned, 7px, 10px, 14px wide at the current tick. While the list scrolls the viewport carries `data-overflowing`.
- Measured before the change (262px sidebar, 1px border): tick strip 14px wide, x 243 to 257 (4px from the inner edge). Rows ran x 12 to 249, so the last 6px of every row, and its fill, sat under the strip.

**Stages with their own Day or Night.**
- src/app/library/workbench.tsx: the one real stage. Puts `.dark` or `.light` on the preview's ScrollProgress. Library pieces, Foundations specimens and Motion stages all render inside it (PieceView), so this one place covers all three sections.
- src/app/foundations/specimens.tsx (Day and Night specimen) and src/app/foundations/art.tsx (Day and Night tile art): `.light` and `.dark` boxes side by side. No popups in them (buttons are `tabIndex -1`), so nothing to pass on.
- src/app/motion/stage.tsx: no theme of its own (only reduced motion). The Day and Night Motion stage flips the whole site.
- Landing: no stage theme (the mountain art reads the site's class).

**Portalled pieces.** Each renders a Base UI Portal, which is a `<div>` holding backdrop, positioner and popup, so that div is the outermost portalled element.
- With an exported Portal wrapper: alert-dialog, context-menu, dialog, drawer, dropdown-menu (menubar uses it), sheet, toast.
- Portal inline in the content piece: autocomplete, combobox, context-menu (ContextMenuContent), dropdown-menu (DropdownMenuContent), hover-card, lightbox, navigation-menu, popover, select, tooltip.
- Built on those, so covered with no change of their own: menubar (DropdownMenuPortal and DropdownMenuContent), date-picker and time-picker (Popover), confirm-popover (Popover), filter-bar (Popover), data-table (Dropdown Menu), command (CommandDialog on Dialog), tags-input (Combobox), sidebar's mobile sheet (Sheet), toolbar and truncate (Tooltip).
- Already there: popups read `useReducedMotionAttribute()` for the Motion stage's switch. The theme follows the same pattern.

Nothing in recon contradicted the brief.

## 1. Rui's notes

### 107. Sidebar hover and tooltip clear of the ticks
- While the list scrolls (`data-overflowing`), each group of rows gets 16px right padding (`[[data-overflowing]_&]:pr-4`). Rows end at 233, ticks start at 243: a **10px gap, the same as the text's 10px inset on the left**. The hover fill and the active fill both follow, since both take the row's box. Measured at 1920, 1440, 1180 and 1024, Day and Night, scrolled with the ticks showing: rows 12 to 233, fill 12 to 233, ticks from 243.
- When the list fits (Foundations and Motion at 1440 by 900) there are no ticks and the rows keep their full width (to 249).
- Hover colours untouched: measured Day rgb(245 245 244) (`--accent`), Night rgb(43 43 43), as before.
- New and Updated tooltip: side left, flips only to above (never right), with an 18px no-go strip at the sidebar's right edge (the ticks: 4px plus 14px). Measured: "New" at x 154 to 202, side left, at all four widths; Tab onto an Updated row shows "Updated 27 Nov" on the left too. At 1024 the sidebar is still 262 wide, so the same room: nowhere near the left edge.
- Full name tooltip: above, from the name's start, no wider than the room left of the ticks (`max-w-(--available-width)`). Tested on a real cut: Motion at 1440 by 420, the list scrolls, the rows narrow and "Springs (Slider and Switch)" is cut. The full name opens above at x 47 to 222, the New mark's tooltip at the left, both clear of 243.
- Reduced motion: the fill lands on the row and ends at 233.

### 108. Popups follow the stage's theme
- New file src/components/ui/stage-theme.ts: `StageThemeProvider` ("dark", "light" or null), `useStageTheme()`, which returns `"dark text-foreground"` or `"light text-foreground"` (always the named class, so Day comes back under a Night site), and `withStageTheme()` to join it with a portal's own className.
- Workbench wraps the demo in `StageThemeProvider`, the same value as the preview's class (null before mount, like the class itself). The preview bar's own tooltips sit outside it and keep the site theme (checked).
- Each portalled piece puts the class on its Portal div (one edit per file: the wrapper where there is one, and the inline Portal in the content piece). Outside a stage the class is undefined and the markup is as before. Genie, positioning and focus code untouched.
- Toasts: the only Toaster is the one inside the Toast demo, so toasts from the stage follow the stage. A Toaster mounted at site level would follow the site, as nothing above it sets the context.
- Checked, all four combinations (site Day and Night times stage Day and Night), at 1440 by 900, on the twelve pieces: Data Table Columns menu, Dropdown Menu, Select, Combobox, Popover, Date Picker, Tooltip, Hover Card, Context Menu, Dialog, Sheet, Toast. For each, the portal's class and the popup's `--background` (Day #fcfcfb, Night #1f1f1e) match the stage: **62 of 62 checks pass**, including a reduced motion run of all twelve (site Day, stage Night) and the preview bar tooltip outside the stage.
- Esc: closes every menu, Select, Combobox, Popover, Date Picker, Dialog, Sheet and Context Menu. Focus goes back to the trigger inside the stage for all of them except Context Menu (see Skipped).
- No console errors on any page in any run.

**Covered:** alert dialog, autocomplete, combobox, context menu, dialog, drawer, dropdown menu, hover card, lightbox, menubar, navigation menu, popover, select, sheet, toast, tooltip, plus date picker, time picker, command dialog, confirm popover, filter bar, data table menus, tags input. **Not covered:** none found.

### 3. Landing buttons one size up
- The Button piece has nothing above `lg` (32px), so it's a **landing only 36px**: `h-9` on both buttons, which is stock shadcn `lg` (h-9, px-2.5, 8px on the icon side). Stock `lg` icon is 16px, so the Search icon went from 14 to 16.
- Measured: both 36px, gap 16px. Explore library 10px sides; Search 8px icon side. ⌘K hint 8px from the top, bottom and right edge.
- First screen: buttons end at 677 of 900 (1440 by 900) and 593 of 844 (390 by 844). The drum's fade ends 46px above the buttons at 1440 (47 at 1920, 36 at 390). No sideways scroll.
- Keyboard: Tab reaches Explore library, then Search; Enter on Search opens the palette.

## Checks
- Type-check and build clean.
- Every changed page 200, Day and Night, no console errors: Library pieces, Foundations Colour, Motion Springs, the landing.
- ESLint on the changed files shows only the two findings that were already there (set-state-in-effect on the sidebar filter restore, aria-hidden on the Navigation Menu's hover mark).

## Calls I made
- "Same gap on its right as the row text has on its left" read as the text's 10px inset inside the row. So the fill ends 10px before the widest tick (14px), not before the narrow 7px ticks.
- Rows narrow only while the list scrolls, since there are no ticks otherwise. Side effect: at short window heights the Motion list scrolls, and "Springs (Slider and Switch)" active gets cut with its tooltip (221px of row; it needs 237). At 1440 by 900 and taller it fits as before.
- The Filter field keeps its full width (it was not in the note), so the rows now end 16px short of its right edge while the list scrolls. One class to align it, if you want that.
- To place the row tooltips without touching other lists, ChangeTag and TruncateLine each gained an optional `tooltip` placement prop, and TooltipContent passes through `collisionAvoidance` and `collisionPadding`. change-tag.tsx and truncate.tsx sit outside the brief's file list; this was the narrowest route. The Library list, grid and Cmd K are unchanged.
- The New tooltip on the left covers the end of its own row's name while it shows. That is what side left means in a 262px sidebar.
- The stage classes also set `text-foreground` on the portal, so any text inheriting colour inside a popup reads in the stage's theme too.
- Landing Search right padding is 7px (`pr-[7px]`), so the hint sits 8px from the outer edge on all three sides, matching the 8px above and below it.

## Skipped or uncertain
- Context Menu Esc: the menu closes, but focus goes to the page body, not the trigger. The demo's trigger is a Card that can't take focus, and the menu opens on right click. This was already so before this fix and has nothing to do with theming. Making the trigger focusable is a separate change to the demo.
- Hovering a cut sidebar name with the mouse shows the New mark's tooltip but not the full name (keyboard focus shows both). The two tooltips share one group, and the mark's is held open by the row. This is older behaviour, first visible now that a name can be cut. Not changed.
- The fallback to above for the New tooltip was not triggered on screen: no row today lacks room on its left. It is set by the collision rules (left, then above, never right).
- Chromium only, no Safari or Firefox pass.
- No frame strips: nothing new moves.

## Icon swaps
None.

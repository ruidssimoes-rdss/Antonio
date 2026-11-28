# Fix 07: sidebar edge, popups follow the stage, landing buttons one size up

## How this runs
One part, one headless session, on branch `fix-07` (made off main at aa79912). Commit at the end with a plain message. Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. Ports 3210 and 3212 hold stale servers; use another port and a production build. No em or en dashes. Example content stays in the Maré world.

## Read first
CLAUDE.md, src/app/globals.css, top 20 lines of CHANGELOG.md, docs/briefs/BRIEF-fix-03.md "Checks at the end of every part", docs/briefs/REPORT-fix06.md.

## 0. Recon (read-only, no writes)
Report in the report's first section, then continue unless something here is contradicted:
- src/app/library/sidebar.tsx: the fluid hover mark (`fluidMark`, `useFluidHover`), the New/Updated mark and its tooltip, and where the scroll ticks come from (scroll-progress / scroll-area). Measure the tick strip's width and its gap from the rows.
- Every place the site shows a piece on a stage with its own Day/Night (src/app/library/workbench.tsx puts `.dark` or `.light` on the preview; also check src/app/motion, src/app/foundations, the landing, and any demo that sets a theme). List them.
- Every piece whose popup goes into a Portal (src/components/ui: alert-dialog, autocomplete, combobox, context-menu, dialog, drawer, dropdown-menu, hover-card, lightbox, menubar, navigation-menu, popover, select, sheet, toast, tooltip, plus date picker, time picker, command and anything else found). List them.

## 1. Rui's notes
1. **107: sidebar hover and tooltip clear of the ticks.** In every section sidebar (Library, Foundations, Motion, any other using src/app/library/sidebar.tsx or a copy of it):
   - The hover fill (the gliding mark) ends before the scroll tick strip, with the same gap on its right as the row text has on its left. It never sits under or over a tick. The active row's fill, if separate, follows the same right edge.
   - Hover colours stay exactly as they are, Day and Night. Rui said no to changing them.
   - The New/Updated mark's tooltip opens to the left of the mark (side left), never over the ticks, and never past the sidebar's left edge at 1024 (if it would, it opens above).
   - Row names still truncate with TruncateLine and the full name tooltip; check the full name tooltip does not cover the ticks either (side left or above, same rule).
   - Check at 1920, 1440, 1180 and 1024, with the sidebar scrolled so the ticks show.
2. **108: popups follow the stage's theme.** When a stage's Day or Night differs from the site's, every popup opened from inside that stage takes the stage's theme, not the site's: menus, selects, comboboxes, autocomplete, popovers, date and time pickers, hover cards, tooltips, context menus, menubar, navigation menu, dialogs, alert dialogs, sheets, drawers, lightbox, toasts fired from the stage, command palettes opened in a stage.
   - Way to do it: one small stage theme context (for example `StageThemeProvider` in src/components/ui or src/lib) that each stage sets to "dark" or "light". Each portalled popup reads it and puts that class on its own outermost portalled element (positioner or backdrop and popup), so the existing `dark` custom variant in globals.css (`&:is(.dark *):not(.light *)`) applies. Outside any stage the context is empty and nothing changes.
   - Do not mount portals inside the stage as the fix (the stage clips, and the Genie and positioning would break). If recon shows a piece where the context route cannot work, say so and use the narrowest alternative.
   - Edit the shared ui files once each; no per demo patches. Genie motion, positioning and focus stay exactly as they are.
   - Toasts: a toast fired from a stage follows the stage; site toasts follow the site.
   - Test all four combinations (site Day + stage Night, site Night + stage Day, and both matching) on at least: Data Table Columns menu, Dropdown Menu, Select, Combobox, Popover, Date Picker, Tooltip, Hover Card, Context Menu, Dialog, Sheet, Toast.
3. **Landing buttons one size up.** Rui's mock reads bigger than the current 32px. "Explore library" and "Search ⌘K" under the drum go to 36px high: the Button piece's next size above `lg` if it has one, otherwise a landing only height of 36px matched in padding and icon size to stock shadcn `lg` (say which you did). Both the same height, gap unchanged, the Kbd hint stays inside the Search button and vertically centred. Re-check the buttons are visible without scrolling at 1440 by 900 and 390 by 844, and the drum's fade never runs over them. Nothing else on the landing changes.

## 2. Do NOT
- No new dependencies. No changes to hover colours, the Genie, motion variables or the sidebar width (262).
- No edits outside src/app/library/sidebar.tsx (and any copy of it), the portalled ui pieces, the stage components that need to set the context, the new context file, the landing button sizing, CHANGELOG.md and the report.
- No push, merge or remote.

## 3. Checks
Build and type-check clean. Every changed page 200 in Day and Night, no console errors. Keyboard: Esc closes each popup and focus returns to its trigger inside the stage. Reduced motion pass. Sheets in `screenshots/fix07/` (split above 8000px), each shot labelled:
- `fix07-sidebar.png`: Library sidebar at 1440 and 1024, Day and Night, one row hovered next to the ticks, and one New mark's tooltip open, at 2x crops of the right edge.
- `fix07-stage-popups.png`: for each of the twelve pieces in note 2, two shots side by side: site Day + stage Night and site Night + stage Day, popup open.
- `fix07-landing.png`: landing at 1920, 1440 by 900 (full first screen) and 390 by 844 (full first screen), Day and Night, plus the two buttons at 2x.
CHANGELOG line dated 28 Nov. Report docs/briefs/REPORT-fix07.md: recon, what changed per note, the pieces covered for 108 and any not covered with why, Calls I made.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Popup still site themed | Class put on the inner popup but the positioner or backdrop sits outside it | Put the class on the outermost portalled element |
| Popup themed but its text wrong | `.light` missing when the stage is Day under a Night site | Always set the explicit class, "light" or "dark", never only "dark" |
| Hover fill jumps or blinks after the edge change | Fluid mark width measured from the group, not the row | Measure from the row and clamp to the strip's left edge |
| Tooltip flips over the ticks on narrow widths | Collision handling picks the right side | Set side left, fallback top, never right |

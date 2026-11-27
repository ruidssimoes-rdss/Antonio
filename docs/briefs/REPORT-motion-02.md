# Report: Motion 02, timing table and Sidebar code sample match Motion 01

Branch `motion-02`, at main 1e68591 (already checked out; tree clean apart from the brief). Nothing pushed, merged, deployed, and no remotes touched. No motion, component, variable, demo or globals.css changes.

## Recon
- CLAUDE.md motion rule and globals.css :root (147-153): --ease-drum, --ease-even, --duration-overlay 100ms, --duration-quick 150ms, --duration-move 300ms, --duration-theme 400ms, --grain. Matches REPORT-motion-01.md.
- Old table (specimens.tsx `timings`): Overlays 100, Hover and colour 150, Ticks in 150, Ticks out 300, Slider spring about 250.
- Sidebar code string (pieces.tsx, one string only): one plain group, the trigger alone inside SidebarInset, no folding groups.
- Each row below was checked against the component code as well as the report.

## Files changed
- src/app/foundations/specimens.tsx: `timings` rows rewritten; reduced-motion note rewritten; two small render changes listed under "Calls made".
- src/app/library/pieces.tsx: the Sidebar entry's `code` string.
- docs/briefs/REPORT-motion-02.md (this file), screenshots/motion02/.

## Table rows and sources
| Row | Shown | Source |
|---|---|---|
| Code panel | 300 | --duration-move; `ease-in-out` literal (report, "Literal numbers": "Sidebar and code panel ease-in-out"). workbench.tsx:286 |
| Screen size | 300 | --duration-move, --ease-even (report 1.3). Device toggle highlight per 1.8. workbench.tsx:238-239 |
| Day and Night | 400 | --duration-theme; ease-in-out as built (report 1.4, "400ms ease-in-out"). theme-toggle.tsx:47-48 |
| Landing drum | 700 | 700ms literal (report, "Literal numbers": "drum 700ms"); curve written in place as cubic-bezier(.2,.7,.2,1), the --ease-drum value. word-drum.tsx:143 |
| Tooltip | 150, 100 | In: --duration-quick, --ease-drum, 4px move (report 1.6). Out: --duration-overlay, --ease-even. tooltip.tsx:89 |
| Ticks ripple | 150, 300 | 20ms per step (report, "Literal numbers": "ripple 20ms per step"); 150 in, 300 out, 800ms hide (report 1.7, "Same 150 in, 300 out, 800ms hide"). scroll-progress.tsx:87,113 |
| Moving highlight | 300, 150 | Tabs and single toggle groups --duration-move, menus --duration-quick, 100ms fade on leaving (--duration-overlay), all --ease-drum (report 1.8). tabs.tsx:93, toggle-group.tsx:40, dropdown-menu.tsx:29 |
| Switch | 300 | --duration-move, --ease-drum; stretch 1.4 and 0.9, track 320ms, hover 1.035 (report, "Literal numbers"); hover over --duration-quick. switch.tsx:52,163 |
| Slider spring | about 250 | Not in globals.css or REPORT-motion-01.md (see "Uncertain"). slider.tsx:60 |
| Sidebar give back | 300 | --duration-move; `ease-in-out` literal (report, "Literal numbers"). sidebar.tsx:225 |
| Sidebar folding groups | 200 | 200ms literal (report, "Literal numbers": "fold 200ms"); --ease-even and the 180 degree chevron turn as built. sidebar.tsx:397-400 |

Rows removed: Overlays (it said menus, dialogs and popovers "fade and zoom in" over 100; --duration-overlay is now for leaving, and the tooltip no longer zooms), Hover and colour (not in the brief's list; colour stays in motionCode as --duration-quick), Ticks in and Ticks out (folded into Ticks ripple).

## Sidebar code sample
Matches demos/sidebar.tsx: the trigger in the inset's own `<header>` with the page title, the Design kit group, the three folding groups (Projects, Library, Recents; Recents closed) built as `Collapsible` > `SidebarGroup` > `SidebarGroupLabel render={<CollapsibleTrigger />}` with the chevron as its last icon > `CollapsibleContent`, the same item names and icons, `SidebarRail`. Shortened: the fixed-width box and Row wrapper, the header and footer button content, the other three Design kit items and the Releases badge are left out.

## Checks
- `rm -rf .next && npm run build`: compiled, no errors or warnings. `npx tsc --noEmit` clean (after the build, which writes Next's route types). eslint on both files clean.
- localhost:3210 serves this build (`next start`). /foundations/motion and /library/sidebar return 200, no page or console errors in Day or Night.
- Playwright read all 11 table rows in both modes (as listed above), and confirmed the Sidebar code panel text holds Collapsible, Projects, Library, Recents, `<header`, SidebarTrigger and ChevronDownIcon.

## Screenshots (screenshots/motion02/, 1920 by 1080)
- motion02-motion-table-day.png, motion02-motion-table-night.png
- motion02-sidebar-code-day.png, motion02-sidebar-code-night.png (code panel open)
- shoot.py: the script that took them and ran the checks.
- screenshots/ is gitignored; these were added with `git add -f` because the brief asks for them to be committed.

## Calls made
- **Bar scale.** The bars were scaled to 300ms = 80px; the 700ms drum would have been 187px, wider than its 160px column. The scale is now 700ms = 80px. Same column, colour and shape.
- **Value label.** The number beside the bar now comes from a `label` on each row (so rows with two timings read "150, 100"); the old special case for "about 250" went with it.
- **Variable names on one line.** Names like --duration-move broke after the "--" at the end of a line. Each name is now wrapped in a no-wrap span; the text style is unchanged.
- **Reduced-motion note.** The table already had one, and it said "every fade becomes instant", which no longer holds (tooltip and tab panels keep their fade). Rewritten to match CLAUDE.md: highlights jump, content only fades, the theme swaps at once, the springs and squish are off.

## Uncertain or skipped
- **Slider spring.** The brief lists it, but it is not a Motion 01 item (Motion 01 touched only the ruler) and has no motion variable or report line. The row stays with "about 250", taken from slider.tsx:60 ("settles in about 250ms"), and says it is a spring with no set duration. Drop it if you want the table to be Motion 01 only.
- **CHANGELOG.md.** CLAUDE.md asks for a dated line on every change, but this brief allows edits to the two files and the report only, so CHANGELOG.md is untouched. Say if you want the line added.
- The Motion page's lede still reads "Short fades. Springs on the Slider only.", while the Switch now squishes. It is outside this brief's files; noted, not changed.

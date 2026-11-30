PASSED

# Batch 29 report: Strip page logic, the view switcher, fixes from the review

Branch batch-29, worktree /Volumes/Rui-Storage/Projects/Antonio-w29, 30 Nov 2026. A production server of this branch is running on port 3390 (log /tmp/w29-server.log). Nothing merged or pushed, no remotes, no new dependencies. One new icon from iconmcp (ultrawide-monitor, vendored as MonitorWideIcon). Props and looks were only added; the API snapshot lost nothing.

Figma: the Figma tools were not used in this headless session, so frames 73:5044 and 68:4832 were not read. The brief's spec was the source.

## Checks
- `npm run check:merge -- 3390` on a cleared `.next`: lint and rules (308 files) clean, build clean, type check clean, blocks visual check 88 shots match, "all clean", exit 0.
- Route scan, Day and Night at 1440: 282 routes and 9 unknown addresses, 582 page loads, 0 problems (every route 200, no console errors; unknown ones 404 with the not found page). screenshots/batch29/routes-scan.txt.
- Blocks visual check before refreshing: only Settings, Table with filters, Dashboard header, Empty states and App Shell moved. Sign in and every site block matched.
- Keyboard (screenshots/batch29/keys.txt): the switcher opens with Enter and with Space, focus lands on the current view, ArrowDown moves down the list, Enter picks a view and changes the content (Settings showed Lessons), Esc closes the menu and focus goes back to the switcher (after the 100 close). The current view is the checked row; Danger zone is red, under a separator. The menu's left edge is 0px from the switcher's.

## Checklist for Rui
Day and Night are the moon or sun button top right of each page. On a block page the stage bar switches width (phone is 390) and state.

1. Settings: http://localhost:3390/blocks/settings. Top row "Settings / Profile", Profile a quiet control with a chevron. Click it: Profile, Notifications, Lessons, Payouts, a separator, Danger zone in red; Profile checked. Pick each: the form under it changes. No section list; the 400 form sits in the middle of the space under the top row. Phone: the same switcher, no Select.
2. Table with filters: http://localhost:3390/blocks/table-with-filters. "Bookings / Overview": pick Upcoming, Past, Cancelled; the rows change (the Level: Beginner chip still applies). The table sits in the middle under the top row.
3. Dashboard header: http://localhost:3390/blocks/dashboard-header. Overview, Schools, Instructors in the switcher; the heatmap's line under its title follows. The page is taller than the panel: scroll it, the top row stays and a thin rule shows under it; scroll back up, the rule goes.
4. Empty states: http://localhost:3390/blocks/empty-states, states First run, No results and Error. Each: the icon, 20 under it the box with title and line, 16 under that the button at the box's width (Primary on First run, Secondary on the others). The warning icon is red, the others grey.
5. The switcher does not move: switch between blocks 1 to 4; "Overview" or "Profile" starts at the same place every time.
6. Phone (390) on 1 to 4: the menu button, the top row under it pinned, the content 24 under it from the top, nothing cut off.
7. Night: repeat 1 to 4. The panel is a clearer step above the sidebar's page; borders, fields, the switcher and Secondary buttons still show on it.
8. Library stage wide width: http://localhost:3390/library/app-shell opens on the new fourth width button (wide monitor icon) with Strip at 1440 by 900, zoomed to fit. Try it on any page, for example http://localhost:3390/library/button.
9. New looks on their Library pages: http://localhost:3390/library/breadcrumb (App top row, with the switcher), http://localhost:3390/library/empty (Box), http://localhost:3390/library/error-state (Box).
10. Marks: http://localhost:3390/library shows Updated on App Shell, Breadcrumb, Empty and Error State; http://localhost:3390/blocks on Settings, Table with filters, Dashboard header and Empty states.

## Measurements (screenshots/batch29/measure.txt, gaps.txt, keys.txt)
At 1440 and 1920 Day, every app block in Strip:
- Switcher's left edge 136 from the panel's left edge on all four Strip blocks and every Empty states state, at both widths (identical). Switcher 28 tall, corner 6, 8 at the sides, 13 text.
- Top row: 40 inside the panel's top and left (41 including the 1px border), 28 tall, on every block.
- Content centred under the top row: the space above equals the space below inside the panel's border (the script measures to the panel's outer edge, so it reads 1 more below: that 1 is the border). Settings 233 above at 1440 and 323 at 1920, Table with filters 215.75 and 305.75, Empty states 303 to 322 at 1440 and 393 to 412 at 1920 across its four states, Dashboard 77.19 at 1920; at 1440 Dashboard is taller than the panel, starts 40 under the top row and scrolls.
- Table with 40 rows (the content made 40 rows taller in the page): content starts 40 under the top row; after scrolling the panel 600 the top row is still at the same y (53 in the window), the window did not scroll, the rule under the row went from transparent at rest to the border colour.
- 390: top row pinned at 64 from the top (under the menu button), content 24 under it on every block, no sideways scroll. The only thing past the right edge is Dashboard's metric tabs, inside their own sideways scroller, as designed.
- Panel padding 40 left and right on every block; 32 between Dashboard's groups; 16 between a form's fields and its Save; a controls row 10 above its table (Table with filters and Empty states' list) and now 10 above the No results message too.

Night (measured, Settings at 1440): page #1f1f1e, panel #353535 (antonio 900). Panel against the sidebar's page: 1.34 (was 1.17 on 950). Text on the panel 9.46, quiet grey 5.46 (was 6.30). Inside the panel the border, field edge, Secondary fill, switcher fill and track are #40403f (1.18 against the panel). Nothing is lighter than #e2e2e1.

## Moved baselines
32 files in tests/blocks, in the baselines commit: settings (4), table-with-filters (4), dashboard-header (4), empty-states (16: four views, Day and Night, 1440 and 390), app-shell (4). Nothing else moved.

## Consistency pass (Part 4.3): what differed and what changed
- Settings and Dashboard had their own 22 top margin above the content: removed; the panel now sets the space under the top row for every block.
- Empty states' messages had 64 above and below (py-16) and Empty's own 24 padding: removed; the panel centres them, and the box look has no padding, so No results sits 10 under its controls row like the table does.
- Top row height, position and panel padding already matched (28; 40); now they are one rule in App Shell, not per block.
- Sign in has no App Shell, top row or panel, so nothing there could line up with the others: unchanged.

## Calls I made (say if you want them the other way)
1. The switcher's icon is a chevron down, not the plus in the frame: a plus reads as "add".
2. "One more step above the Night page": the panel was 950, one step above the page; it is now 900. Several Night tokens are 900 already (border, field edge, Secondary fill, track, selected), so they would vanish on the panel. Inside the panel only they move one step up (875; the control edge to 850), set once in globals.css. Popups open outside the panel and keep the page's values.
3. "10 top row to controls" conflicts with Part 1 (short content centred under the row; the checks measure Table centred). Part 1 wins. The 10 that holds everywhere is a controls row to its table or message.
4. The section part's width: "Instructors" measures 66.0 at 13, the "/" 4.7, with 12 between: 82.7, so the token is 83. The "/" sits 12 after the name; the switcher starts 12 after the 83. With "Settings" the gap before the switcher is wider than with "Instructors": that is what keeps the switcher still.
5. Dashboard keeps "Bookings" as its section, as Batch 27 had it (its sidebar row is Overview). Its three views share one layout; the heatmap's line names the view ("Last 12 months, the seven schools"). The numbers do not change.
6. Empty states' switcher has Table's four views; picking one changes the label only, since the stage sets which empty moment shows.
7. Each view row closes the menu when picked (closeOnClick); the menu is Dropdown Menu's default width (256).
8. In Day the switcher's muted fill is very faint on the panel (1.04): the panel is the card colour, a hair from muted. Its text reads 5.17. One value if you want it stronger.
9. The rule under the top row fades in and out in 150 (quick, even curve); none with reduced motion.
10. Empty and Error State's box look is a new part (EmptyBox, ErrorStateBox) the title and line go in, since only those two sit in the box.
11. The wide stage zooms (CSS zoom) rather than scaling with a transform, so the space below it shrinks with it. Moving to or from wide jumps instead of animating the width.
12. The Library's App Shell demo (Strip) also got the switcher (Overview, Upcoming, Past) and fills 1440 by 900 at the wide width.

## Commits
Part 1; Part 2; Part 3; Part 4; Library and block entries, docs/blocks.md, marks; the baselines, registry and API snapshot; this report and the changelog.

## Shots
screenshots/batch29 (copied to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch29): shots/ has every app block and Empty states state at 1440, 1920 and 390, Day and Night, plus Sign in, Settings with the switcher open at each size, and the App Shell, Breadcrumb, Empty and Error State Library pages, Day and Night, full page (62); measure.txt, gaps.txt, keys.txt, routes-scan.txt and the scripts that made them.

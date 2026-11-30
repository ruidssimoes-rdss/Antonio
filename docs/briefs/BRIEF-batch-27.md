# Batch 27: App blocks in Strip, from Rui's Figma

## Goal
António's app shell becomes Strip (Rui's direction, signed off 30 Nov), and the five app blocks (Table with filters, Dashboard header, Settings, Empty states, Sign in) are rebuilt in it from Rui's Figma frames. Every new look lands in a piece as a new look or prop, so blocks stay pieces plus layout classes. Audit items S21 to S30 are folded in.

## How this runs
One headless session on branch `batch-27`, made off `batch-26`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w27. Port 3370, production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3360. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3370` must pass at the end. Props and looks are added, never renamed or removed. No new dependencies. Icons from iconmcp only (vendored in src/components/icons.tsx).

Figma source (file PBpgfP359nOBMaILVp1FGg, António direction), for reference if a Figma tool is available; the spec below is the source either way: Table 39:3021, Dashboard 54:2, Settings 57:2179, Empty states 57:537 (first run), 57:1084 (no results), 57:1631 (error), Sign in 36:716, Sign up 36:2028, Reset 36:2099. Sizes below are Rui's frames at 1440 by 900. Every colour is a theme token; never type a hex. Every size that exists as a token or a component size uses it.

## 0. Recon (read only, no writes)
Read CLAUDE.md, CHANGELOG.md, docs/blocks.md, docs/briefs/REPORT-batch25.md and REPORT-batch26.md, src/app/globals.css, and these files: src/components/ui/app-shell.tsx, sidebar.tsx, nav-item.tsx, page-header.tsx, breadcrumb.tsx, search-input.tsx, stat-card.tsx, card.tsx, badge.tsx, chart.tsx, segmented-control.tsx, data-table.tsx, table.tsx, description-list.tsx, empty.tsx, error-state.tsx, field.tsx, input-group.tsx, button.tsx, filter-bar.tsx; src/components/blocks/table-with-filters.tsx, dashboard-header.tsx, settings.tsx, empty-states.tsx, sign-in.tsx; src/app/blocks/* and the App Shell library page. Report which looks and props exist today. Continue to Part 1 unless recon contradicts this brief (for example a piece named here does not exist); then stop and report.

## Part 1. Theme
- Add a surface token `--sheet` (with its Tailwind name) for the app panel, Day and Night. Day: the card surface (white). Night: one step lighter than the Night page on the antonio scale, never pure black, under the Night ceiling. Note it in globals.css beside the other surfaces.
- Add a CLAUDE.md rule line under the blocks rules: "Inside the app panel there are no stacked surfaces: sections sit on thin rules, tables keep their frame, a selected metric tile is a state, not a card."

## Part 2. App Shell: look="strip" (the new default)
Add `look="strip"` to App Shell and make it the default. The current shell stays as `look="rail"` (icons, folding rail, long nav), unchanged. Every existing use that relied on the old default passes `look="rail"` explicitly only if it must keep the old look; the App Shell library page shows Strip first, Rail second.
- Window: page colour. Sidebar 256 wide on the page colour, no border, no fill. Panel: 12 from every window edge on the right, top and bottom; 24 between sidebar and panel; 1px border (border token), corner the card corner, fill `--sheet`. The panel is the only surface. Sidebar padding: 12 top and bottom, matching the panel.
- No header bar.
- Sidebar, top group: Brand Mark 24 (in a 28 box), then 10 below it a "Search" row (13 regular, quiet grey, 28 tall) that opens Command (the existing command palette). Bottom group: Settings row pinned at the bottom. Top and bottom groups take equal height so the nav group sits centred vertically between them (flex, not absolute).
- Nav rows: Nav Item gets a no-icon look (add a prop, do not remove the icon look). Rows 28 tall, 2 apart, text 13 inset 10, full sidebar width. Inactive: regular, quiet grey. Active: muted fill, medium, text colour, control corner. Hover: the sidebar hover token. Counts as plain text at the row's end (13 regular quiet grey, tabular), no badge. Example nav (Maré): Overview, Bookings 104, Calendar, Schools, Instructors, Students, Lessons, Payouts, Reviews, Messages, Reports. Settings is a row of the same look.
- Panel content: padding 40 (phone 16). When the content is shorter than the panel, it is centred vertically in the panel; when taller, it starts at the padding and the panel scrolls (the panel scrolls, not the window). Content width fills the panel.
- Phone (under 768): sidebar hides; the panel runs edge to edge with no outer gap and no border; a menu button at the panel's top left opens the sidebar in Sheet from the left, same rows. Measure at 390.
- Night: sidebar on the Night page, panel on Night `--sheet`.

## Part 3. Shared page pieces
- Page Header gets `look="toprow"`: one row, 28 tall. Left: Breadcrumb ("Bookings / Overview": parent text colour, separator "/" with 12 either side, current part quiet grey, all 13 regular). Middle: Search Input 236 wide, truly centred in the row (three columns, outer two equal, as the Site nav fix). Right: actions (the primary action, default size). 10 below the row comes the next row.
- Controls row (Table and No results): Columns (Secondary, chevron down icon before the label) at the start; filter chips, Add filter (plus icon) and Clear all (ghost) at the end; everything 28 tall in one row (audit pattern 3: one height per row). 10 below the controls row comes the table or the message.
- Badge gets `look="status"` with `tone` success, warning, destructive: fill the tone at 10 percent, no border, corner 6 (the control corner), padding 2 by 8, 12 medium in the tone's colour. Same shape as the Level tag. Check the text reaches 4.5 on its tint Day and Night; if a tone fails, use the tone's text token and report it.
- Card gets `look="section"`: no box. A thin full-width top rule (border token), 16 below it the head: small title 13 medium in the text colour, optional line 13 quiet grey under it 4 apart, optional action at the end of the title's line. 16 between head and body.

## Part 4. Table with filters (frame 39:3021)
Strip shell, Bookings active. Page Header toprow (Bookings / Overview, Search, New booking Primary). Controls row. Then the table.
- Data Table keeps its frame: 1px border, corner 12 (its rounded-xl), row lines, outer cells padded 16 (first cell's left, last cell's right), cells 13. Columns fill the frame exactly at 1440 and 1920; 0 sideways scroll on desktop.
- Status column uses Badge status: Confirmed success, Pending warning, Cancelled destructive. The Level column keeps its Level tag.
- New booking still opens the takeover; S26 applies to it.
- Phone (390): controls collapse to Columns plus a Filters button; table rows become a list (Item) with student, date and status (audit Table 5).

## Part 5. Dashboard header (frame 54:2)
Strip shell, Overview active. Page Header toprow (Bookings / Overview, Search, New booking). Then three parts, 32 apart.
1. **Metric tabs.** Stat Card gets `look="tab"`. One row of six, equal widths, 8 apart, no dividers: Bookings, Revenue, Cancellations, Average group, Students, Rating (Maré figures, euros for Revenue). Tile padding 12 by 16. Top line: label 13 regular quiet grey at the start, change 13 regular at the end, in the success colour when the change is good and destructive when bad (Cancellations up is bad; good or bad, not up or down), with a screen reader word ("up 12 percent, good"). Under it 4 apart: the figure 16 medium tabular. Unselected: no fill, no border, figure quiet grey. Selected: the card surface (white in Day), 1px border, corner 6, no shadow, figure in the text colour. The row behaves as one radio group, like Segmented Control: arrow keys move, Focus E, one moving highlight on the motion variables (reduced motion jumps). The selected tab drives the chart section.
2. **Chart section.** Card look section. Title follows the tab: "Bookings over time" (and the same pattern per metric), line "Last 12 months, every school". Action at the end: Segmented Control "Year" / "By hour". Chart gets `type="heatmap"`:
   - Year: 52 columns (weeks) by 7 rows (days). By hour: 12 columns (08:00 to 19:00) by 7 rows.
   - Squares corner 2, gap 4, cells flex to the width (about 16 at 1440). One ink, the text colour, at five steps: the muted token for zero, then 14, 32, 56 and 85 percent. Month labels on top (12 quiet grey), Mon, Wed, Fri on the left (12 quiet grey); hour labels on top for By hour.
   - Foot line 12 below: total at the start ("4,120 bookings in the last year", 12 quiet grey), Fewer, five sample squares, More at the end.
   - Every cell has a tooltip ("12 bookings on Tue 4 Mar") and the grid has a screen reader table summary. Night: the ink steps on the Night text colour; check the lowest step is visible on Night `--sheet`. Nothing animates on load.
   - The old bar chart in this block goes; the Chart bar type stays in the kit.
3. **Recent bookings.** Card look section, title "Recent bookings", action "View all" (link). Body: the framed Data Table as Part 4, 8 rows, no controls row.
- Phone: metric tabs scroll sideways in one row (snap), heatmap Year shows the last 13 weeks, the table becomes the list.

## Part 6. Settings (frame 57:2179)
Strip shell, Settings row active, no main nav row active. Page Header toprow with Breadcrumb "Settings / Profile" only (no search, no action).
- Two columns 32 below: section nav column 240 wide (Nav Item no-icon rows: Profile active, Notifications, Lessons, Payouts; then a short divider 8 above and below; then "Danger zone" in destructive), and the fields column 400 wide, placed so its centre sits on the panel's centre (as Rui's frame). Fields: InputGroup with label inside (School name "Maré Ericeira", Contact email "ericeira@mare.pt", Notes as a Textarea with label inside, 140 tall), 12 apart. Save profile: Primary, full width of the fields column, size lg (32), 16 under the last field.
- Sentence case labels everywhere. Only Bookings (in the main nav) carries a count.
- Danger zone section (when chosen): its title through the field's title part (S24), a short line, and a Destructive button opening Alert Dialog.
- Phone: the section nav becomes a Select at the top; fields full width; Save at the end of the form.
- The small icon above "Profile" in Rui's frame is a leftover; leave it out and say so in the report.

## Part 7. Empty states (frames 57:537, 57:1084, 57:1631)
Strip shell, Bookings active, Page Header toprow as Part 4. Empty gets its layout fixed (audit Empty states 1, 2, 4): no dashed box, no outline. The message sits centred in the space under the rows (the panel centres the whole content when short). Stack: icon 20 in quiet grey, 20 below it the title 13 medium text colour, 8 below the description 13 regular quiet grey on the body line height (16), max width 360, centred, 24 below the action.
- First run: calendar icon, "No bookings yet", "Bookings show here once students book. Open a lesson slot at a school to take the first one.", action "Open a lesson slot" as Primary (Rui drew Primary beside the header's Primary New booking; keep it as drawn and note it in the report). No controls row.
- No results: controls row present with the chip "Status: Confirmed", Add filter, Clear all. Search icon, "No booking matches", "Nothing matches these filters this week." (Rui's frame says "Nothing at Sagres is on a weather hold this week", which does not match the chip; use the line given here and note it), action "Clear filters" Secondary.
- Error: Error State, warning icon in destructive, "Bookings could not load", "The booking service did not answer. Nothing was lost.", action "Try again" Secondary. No controls row.

## Part 8. Sign in (frames 36:716, 36:2028, 36:2099)
No App Shell. One block centred in the window both ways, two columns 100 apart.
- Left column: Brand Mark (the asterisk mark, 24, no tile), 32 below it a nav list of links (13, rows 28): "Sign in to Maré", "Create an account", "Learn more", a short divider (8 above and below), "Docs". The current page's item medium text colour; the others regular quiet grey. Reset password has none active.
- Right column 400 wide: headline 20 medium ("Lessons, schools and bookings in one place." on sign in, "One account for every school and lesson." on sign up, "Reset password" on reset). 32 below: fields 20 apart (label inside; sign up shows placeholders). 24 below the last field: Primary full width, lg (32). 12 below: "Forgot password?" link (sign in only). 24 below: Secondary full width lg ("Email me a sign in link" / "Join with an invite code"). Reset: one email field, "Send reset link", then the link "Back to sign in".
- No "or" divider, no footer line, no provider buttons (Rui: none).
- Phone: one column, the form first, the nav list at the bottom.
- S23 applies.

## Part 9. Audit items S21 to S30 (LOOKS-for-Rui-2, all "fix as described")
S21 Data Table, Table cells and Description List take a `numeric` option; blocks use it instead of typing tabular figures; the blocks check fails on the class inside blocks. S22 Card's title row holds a badge without growing; Pricing drops its 2px nudge; prices still line up. S23 Sign in drops its leftover field helper. S24 Danger zone heading through the field's title part. S25 Focus E on clickable table rows. S26 Tab stays inside the New booking takeover until it closes. S27 Data Table drops its three duplicate header hover lines. S28 the label inside a field reads the small type token. S29 remove the unused exports listed in LOOKS-for-Rui-2 (habit list and ten site-only types; pieces' own exports and the four unused icons stay). S30 one helper for Previous and Next across section pages.
Read /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch20/LOOKS-for-Rui-2.md for each item's detail.

## Part 10. Library, docs, marks
- Library pages and demos: App Shell (Strip first), Nav Item (no-icon), Page Header (toprow), Badge (status), Card (section), Stat Card (tab), Chart (heatmap, both modes), Empty. Each new look gets a demo row with a title in the house demo title style. Update the miniatures that change.
- Block pages: all five app blocks rebuilt; their stage states, Copy prompt and registry items updated; baselines refreshed (list them).
- docs/blocks.md: Strip is the app shell; the no stacked surfaces rule.
- src/lib/marks.ts: Updated for App Shell, Nav Item, Page Header, Badge, Card, Stat Card, Chart, Empty, Data Table, and the five blocks. CHANGELOG lines dated the day of the run.

## Do NOT
- No site block changes (Site nav, Footer, Section header, FAQ, Feature grid, Steps, Pricing) except S22's nudge removal in Pricing.
- No removal or renaming of any prop or look; the Rail shell stays fully working.
- No new pieces: everything lands as a look, prop or Chart type on an existing piece. If something truly cannot, stop that part, finish the rest, and say why in the report.
- No push, merge or remote. No edits outside the worktree except the report copy.

## Checks
- check:merge clean. Every route 200 Day and Night, no console errors.
- Blocks visual check: only the five app blocks, Pricing (S22) and pieces named here move; list every moved shot.
- Measure at 1440 Day for each app block: sidebar 256, panel 12 from the window and 24 from the sidebar, panel padding 40, nav rows 28 and 2 apart, top row 28, Search Input 236 and its middle 0 px off the panel's middle, table 0 sideways scroll, metric tiles 8 apart with equal widths, heatmap cell gap 4 and corner 2.
- 1920: the panel grows, content fills it, nothing stretches oddly; shots of all five.
- Short versus tall: Empty states centred in the panel; Table with 40 rows starts at the padding and the panel scrolls.
- Night: every colour a token, nothing pure black, `--sheet` a step above the page, status tags and the lowest heatmap step readable, quiet grey text at 4.5.
- 390: Strip phone (panel edge to edge, Sheet menu), every app block and Sign in, nothing cut off.
- Keyboard: metric tabs as a radio group, Focus E on rows, Tab trapped in the takeover, skip link reaches the panel.

## Report
docs/briefs/REPORT-batch27.md, first line PASSED or FAILED. A numbered checklist for Rui with full clickable links on http://localhost:3370 (each block page, each new look's library page). Then: tokens used, measurements, moved baselines, calls you made, anything skipped. Shots of all five app blocks and every state at 1440 and 390, Day and Night, plus 1920 Day. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch27/.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3370 > /tmp/w27-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3370/ answers (give up after 5 minutes and say so in the report), then stop.

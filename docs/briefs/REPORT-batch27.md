PASSED

# Batch 27 report: App blocks in Strip, from Rui's Figma

Branch batch-27, worktree /Volumes/Rui-Storage/Projects/Antonio-w27, 30 Nov 2026. A production server of this branch is running on port 3370 (log /tmp/w27-server.log). Nothing merged or pushed, no remotes, no new dependencies. One new icon from iconmcp (asterisk, vendored in src/components/icons.tsx). Props and looks were only added; the API snapshot lost nothing.

Figma: the Figma tools were not granted in this headless session, so the frames were not read. The brief's spec was the source, as it allows.

## Checks
- `npm run check:merge -- 3370` on a cleared `.next`: lint and rules (308 files) clean, build clean, type check clean, blocks visual check 88 shots match, "all clean", exit 0.
- Route scan, Day and Night at 1440: 282 routes and 9 unknown addresses, 582 page loads, 0 problems (every route 200, no console errors; unknown ones 404 with the not found page). screenshots/batch27/routes-scan.txt.
- Blocks visual check before refreshing: only the five app blocks and App Shell moved. Pricing (S22) and every other site block matched, so S22 moved no pixel.
- Keyboard (screenshots/batch27/keys.txt): the metric tabs are one radio group ("Metric, last 12 months"), one Tab stop, arrows move and choose and wrap, Home and End work, the chart title follows; a clickable row takes Focus E (the text colour, drawn inside the row); Enter opens the right panel, Esc gives focus back to the row; Tab and Shift Tab stayed inside the New booking takeover for 35 presses; the first Tab is "Skip to main content" and Enter puts focus in the panel's main; Search opens Command; at 390 the menu opens the Sheet with the same 13 rows.
- One build attempt failed because Google Fonts did not answer (network); the same build passed on the next try. No code change.

## Checklist for Rui
Day and Night are the moon or sun button top right of each page. On a block page the stage bar switches width (phone is 390) and state.

1. Strip shell: http://localhost:3370/library/app-shell. Strip first: the asterisk, Search, the nav rows centred top to bottom, Settings at the foot, one bordered panel. Rail second, as it was. Click Search: Command lists the rows.
2. Table with filters: http://localhost:3370/blocks/table-with-filters. Top row: Bookings / Overview, Search centred, New booking. Controls row: Columns (chevron first) at the start; Level: Beginner, Add filter, Clear all at the end, all 28 tall. The framed table with green, amber and red status tags. Click a row (right panel), New booking (takeover, Tab stays inside). Phone: Columns and Filters, the rows as a list.
3. Dashboard header: http://localhost:3370/blocks/dashboard-header. Six metric tabs, Bookings chosen on the card surface; arrow keys move it and the heatmap title follows. Year and By hour. Hover a square for its tooltip. Recent bookings under a thin rule, View all at the end. Phone: tabs scroll sideways, the year shows its last 13 weeks.
4. Settings: http://localhost:3370/blocks/settings. Settings row chosen in the sidebar, Settings / Profile on the top row, the section list on the left, the 400 form in the middle of the panel, Save profile at 32. Danger zone: Delete school opens an Alert Dialog. Phone: the list is a Select.
5. Empty states: http://localhost:3370/blocks/empty-states, states First run, No results and Error from the stage bar. Each message in the middle of the panel with no box. Clear filters or Try again moves to the list.
6. Sign in: http://localhost:3370/blocks/sign-in, states Sign in, Sign up and Reset. The mark and the link list 100 from the 400 form; the current link in the text colour (none on Reset).
7. New looks on their Library pages: http://localhost:3370/library/nav-item (no icon), http://localhost:3370/library/page-header (top row), http://localhost:3370/library/badge (status), http://localhost:3370/library/card (F Section), http://localhost:3370/library/stat-card (tabs), http://localhost:3370/library/chart (heatmap by week and by hour), http://localhost:3370/library/empty (in an app panel).
8. Marks: http://localhost:3370/library shows Updated on App Shell, Nav Item, Page Header, Badge, Card, Stat Card, Chart, Empty, Error State and Data Table; http://localhost:3370/blocks on the five app blocks. The App Shell tile is the Strip miniature.
9. Night: repeat 2 to 6. The panel is a step above the sidebar's page; nothing glares.

## Tokens used
No hex typed outside globals.css.
- `--sheet` (added): Day `var(--card)` (#fcfcfb), Night antonio 950 (#2b2b2b), one step above the Night page (#1f1f1e), under the Night ceiling. Tailwind `bg-sheet`.
- `--success-ink` and `--warning-ink` (added): Day oklch 0.48, Night 0.78, the status tag's text (see the calls).
- Window and sidebar: `--background`. Panel edge and the section rules: `--border`. Nav rows: `--muted-foreground`, current on `--muted` in `--foreground`, hover `--sidebar-hover`. Breadcrumb: parent `--foreground`, "/" and current `--muted-foreground`.
- Status tags: `--success`, `--warning`, `--destructive` at 10 percent; text `--success-ink`, `--warning-ink`, `--destructive-ink`.
- Chosen metric tab: `--card` with `--border`. Heatmap: `--foreground` at 14, 32, 56, 85 percent; nothing `--muted` (Night `--track`).
- Empty icon `--muted-foreground`; the Error icon `--destructive-ink`.

## Measurements (screenshots/batch27/measure.txt and extra.txt)
At 1440 Day, every app block:
- Sidebar 256 wide, 12 from the window's top, bottom and left. Panel 12 from the window's top, right and bottom, 24 from the sidebar, corner 12.
- Panel padding 40 on both sides (inside its 1px border); 16 on a phone.
- Nav rows 28 tall, 2 apart.
- Top row 28; Search Input 236 wide, 28 tall, its middle 0px off the panel's middle (Table, Dashboard, Empty states).
- Tables: 0 sideways scroll at 1440 and 1920, and the columns fill the frame exactly (the spare column measures 0 at both widths).
- Metric tiles: six at 169 each, 8 apart. Heatmap: 364 squares, 4 apart both ways, corner 2, 15.64 square at 1440.
- Settings: section list 240, fields 400, the fields' middle 0px off the panel's middle at 1440 and 1920.
- Sign in: 100 between the columns, form 400, headline 20, link rows 28.
- Short versus tall: Table (8 rows), Settings and the Empty states are centred top to bottom (equal space above and below). Dashboard is taller than the panel: it starts at 40 (41 with the border) and the panel scrolls, not the window. Table with 40 rows (the content made 40 rows taller in the page): starts at the padding, the panel scrolls, the window does not.
- 390: the panel runs edge to edge (left 0, top 0, no border), the menu opens the Sheet, no sideways scroll; every block and Sign in fit.
Night: page #1f1f1e, panel #2b2b2b, nothing pure black. Quiet grey text 6.30 on the panel (7.34 on the page); Day 5.35. The lowest heatmap step on the Night panel is #454544 (1.48 against the panel); the empty step, the track #353535, is 1.15. Status tags: see the calls.

## Moved baselines
44 files in tests/blocks, in the baselines commit: sign-in (all 12: three states, Day and Night, 1440 and 390), settings (4), table-with-filters (4), dashboard-header (4), empty-states (16: four views, Day and Night, 1440 and 390), app-shell (4). Nothing else moved.

## Calls I made (say if you want them the other way)
1. Day `--sheet`: the brief says "the card surface (white)", but the card is #fcfcfb, the same as the page, and the theme has no white. I kept the card surface, so in Day the panel is set apart by its border only. If you want white, it is one value in globals.css (#ffffff, a value outside the antonio scale).
2. The sidebar sits 12 from the window's left too (12, sidebar 256, 24, panel, 12), so the chosen row's fill never touches the window's edge.
3. The Strip mark is the asterisk with no tile, the same as Sign in. Brand Mark gained size sm (24) and look plain.
4. Status tags: green and amber failed 4.5 on their own tint (Day green 4.04, Day amber 4.43, Night amber 4.49). The brief says to use the tone's text token; only red had one, so I added `--success-ink` and `--warning-ink` the same way `--destructive-ink` works. Now Day 5.14 and 5.72, Night 6.24 and 5.91; red 5.48 and 5.46. The metric tabs' good and bad changes use the same inks.
5. Heatmap nothing step: the muted token in Day as asked; in Night the muted token is the panel's own fill, so empty days would vanish, so Night uses the track. In Day the empty squares are very faint (1.04), as specified.
6. The chosen metric tab is on the card surface: in Night that is the page colour, darker than the panel, so it reads as a darker inset there.
7. The heatmap is a new export of Chart, `ChartHeatmap`, rather than a `type="heatmap"` prop: Chart's other types are chart library parts inside ChartContainer, with no single component to give a type. The metric row is `StatCardTabs`, a new part of Stat Card (a radio group needs a container, and the gliding surface lives in it). Both are parts of existing pieces, not new pieces.
8. Added props, all optional: App Shell look and settings (the nav item's icon is now optional); Nav Item look (plain, text) and tone; Nav List hover; Brand Mark size sm and look; Page Header look; Badge look and tone; Card look section; Stat Card look and tabValue; Data Table toolbar, controls, pagination, phoneRow and column meta numeric; Table cell and Description List details numeric; Filter Bar size and Add filter's label; Error State media variant; Input Group textarea label.
9. Add filter keeps its dashed outline, at 28. Header actions carry no plus icon. First run's "Open a lesson slot" is Primary beside the header's Primary, as drawn.
10. No results says "Nothing matches these filters this week." (the frame's Sagres line did not match its chip).
11. Settings: the small icon above Profile in the frame is left out. Billing became Payouts (a Description List). The save bar and Hold to Confirm left the block: each form section has its own Save, Danger zone deletes through an Alert Dialog. The short rule above Danger zone is 24 wide.
12. Table with filters: statuses are Confirmed, Pending and Cancelled (Weather hold became Pending). It opens filtered by Level: Beginner, so all three tags show.
13. App Shell's Phone section shows Rail's two phone layouts, so Table with filters given a phoneLayout renders in Rail there.
14. The breadcrumb's "/" is quiet grey, like the current part.
15. Empty messages keep 64 above and below inside the panel, so they sit apart from the top row while the panel centres the whole page.
16. Below 672 of its own width the top row puts Search on a second row, full width.
17. S27: two header lines went; the third `hover:bg-transparent` is the body's empty message row, not a duplicate, so it stays.
18. S29: the habit list export and seven site only types went (SectionOrders, BlockGroup, BlockProps, Foundation, Behaviour, UsedBy, MarkKind). Seven, not ten, today: the block state types (SignInState and the like) are the blocks' own exports and stay, and the proxy export is read by Next.
19. Focus E is 1.5 wide; Chromium at 1x draws it 1px, as on buttons.

## Skipped
- The Figma frames were not read (tool not granted).

## Commits
Part 1; Part 2; Part 3 (with S21, S25, S27, S28 in the pieces); Part 4; Part 5 (with the S21 blocks check); Part 6 (S24); Part 7; Part 8 (S23); Part 9 (S22, S29, S30); Part 10; the baselines, registry and changelog; the Search fix; this report.

## Shots
screenshots/batch27 (copied to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch27): shots/ has every app block and state at 1440 and 390, Day and Night, and 1920 Day (50), and the eight Library pages of the new looks, Day and Night, full page (16); measure.txt, extra.txt, keys.txt, routes-scan.txt and the scripts that made them.

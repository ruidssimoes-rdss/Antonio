# Batch 08: App Shell and Blocks wave 1

## How this runs
One headless session on branch `batch-08`, made off `review-0607` (Batch 05 plus the audit and lint of Batch 06 plus the registry, brand layer and Get started of Batch 07; nothing on main), in the worktree /Volumes/Rui-Storage/Projects/Antonio-w08. Use port 3280 and a production build. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. Maré world for all content (a Lisbon app that books surf lessons; António Ferreira is Head of Product). No personal pronouns in site copy. The lint rules from Batch 06 must pass. Rui is away and reviews later; where a look has no precedent, pick the option closest to existing António pieces and list it under Calls.

## Read first
CLAUDE.md, src/app/globals.css, top 15 lines of CHANGELOG.md, docs/briefs/REPORT-batch05.md, REPORT-batch06.md, REPORT-batch07.md, AUDIT-batch06.md (the Look list: do not build on anything listed there as broken), src/components/ui/sidebar.tsx, resizable.tsx, split-view.tsx, page-header.tsx, data-table.tsx, filter-bar.tsx, stat-card.tsx, empty.tsx, error-state.tsx, the Library's pieces.tsx, workbench.tsx, overview.tsx, miniatures.tsx, the registry script from Batch 07, src/app/blocks and src/app/get-started.

## The rule for blocks
A block is built only from António pieces and tokens. It adds no styling of its own: no new colours, sizes, radii, shadows or durations, no restyled pieces. Layout classes (grid, flex, gap and padding on the spacing scale, max widths) are fine. If a block needs a look no piece has, stop, do not invent it: build the block without it and list it under Calls as a piece change for Rui. Write this rule at the top of a short docs/blocks.md and on the Blocks overview page in one line.

## Part 1. App Shell (a piece, Layout group)
src/components/ui/app-shell.tsx, built on the Sidebar piece (and Resizable or Split View where they fit):
- Left sidebar (collapsible to icons, the Sidebar piece's behaviour), with a brand slot at the top that reads the app's name and logo from the brand layer (Batch 07), a nav, and an account menu slot at the foot (Avatar plus name, opening a Menu).
- Main panel with an optional Page Header slot.
- Right panel that opens and closes (details, a booking), resizable, remembered.
- Full-screen takeover view (a focused task over the shell, Esc to leave, focus returns).
- Below 1024 the sidebar becomes a Sheet; below 768 the right panel becomes a Sheet too.
- Keyboard: skip link to main, the Sidebar piece's shortcut, Esc closes the right panel and the takeover.
- Library entry with demo (Maré admin: Overview, Bookings, Schools, Instructors, Payouts), miniature, registry item.

## Part 2. Blocks section
- /blocks: overview in the Library overview layout: title, one line rule, a grid of tiles (the shared Tile, with a miniature of each block), no filter yet.
- /blocks/<slug>: block page with the title row (name / description), a full-width stage (the Workbench's Day and Night and screen size switch, the stage fills the content width), the code below it as one file with Copy and Copy prompt, Previous and Next. The sidebar is the same section sidebar as Library, listing blocks.
- Blocks are listed in one file (src/app/blocks/blocks.tsx) like pieces.tsx, with added dates so New marks work.
- Each block is a registry item (registry:block) through Batch 07's script, with its pieces as registryDependencies; /blocks/<slug>.md and llms.txt include blocks.
- The dock's Blocks section and Cmd K list them. Replace the holding page.

## Part 3. Blocks wave 1 (five)
1. **Sign in**: sign in, sign up and reset password as three states switchable on the block page (Segmented Control in the stage's toolbar, not inside the block). Field with label inside, Password Input, Button, Link, Separator with label ("or"), error state on a wrong password. Maré brand slot at the top.
2. **Settings**: inside the App Shell. Sections Profile, Notifications, Lessons, Billing, Danger zone, with a section nav (Nav item list) and Description List or Field rows, Switches, Select, Save bar (Action Bar) that appears on change, Hold to Confirm for deleting the school.
3. **Table with filters**: inside the App Shell. Page Header (title, count, primary action), Filter Bar, Search Input, Data Table of Maré bookings (status with Status Dot or Badge, instructor, level, date, price), Pagination, row click opens the right panel with the booking.
4. **Dashboard header**: inside the App Shell. Page Header with a range Segmented Control (Today, Week, Month), four Stat Cards (bookings, revenue with Rolling Counter, cancellations, average group size), a Chart below.
5. **Empty states**: inside the App Shell. Three states switchable from the stage toolbar: first run (Empty with a primary action), no results (after a filter, with clear filters), error (Error State with retry). Each in a real page context, not floating.
Every block: Day and Night, 1920, 1440, 1024 and 390, keyboard path, reduced motion.

## Do NOT
- No new dependencies. No changes to existing pieces' looks. If a piece needs a fix to work in a block, keep it to behaviour and list it.
- No push, merge or remote. Do not touch /Volumes/Rui-Storage/Projects/Antonio (the main folder) or ports 3220 to 3270.

## Checks
Build, type-check and lint clean. /blocks, every /blocks/<slug>, /library/app-shell, their .md pages and registry items 200, Day and Night, no console errors. Install test: add app-shell and table-with-filters through the registry into a temp Next app (as Batch 07 did), build it, screenshot next to the site. Sheets in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch08/: batch08-app-shell.png (all regions, collapsed, right panel, takeover, 1920 and 390), batch08-blocks-1.png and -2.png (each block at 1920 Day and Night, 390 Day), batch08-install.png. CHANGELOG lines dated the day of the run. Report docs/briefs/REPORT-batch08.md: the shell's parts and keyboard, each block with the pieces it uses, every piece change a block wanted (for Rui), Calls I made.

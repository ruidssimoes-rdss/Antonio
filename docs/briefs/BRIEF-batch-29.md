# Batch 29 (27b): Strip page logic, the view switcher in the breadcrumb, fixes from Rui's review

## Goal
Every Strip page follows one logic (Rui's Figma frames 73:5044 and 68:4832, 30 Nov): the top row is pinned to the top of the panel; its breadcrumb's second part is a switcher that opens a Dropdown Menu of that section's views (the old section list column goes); the content sits centred in the space under the top row and grows from the centre. Plus the fixes from Rui's Batch 27 review.

## How this runs
One headless session on branch `batch-29`, made off `main`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w29. Port 3390, production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3380. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3390` must pass at the end. Props and looks are added, never renamed or removed. No new dependencies. Icons from iconmcp only.

## 0. Recon (read only)
Read CLAUDE.md, CHANGELOG.md, docs/blocks.md, docs/briefs/REPORT-batch27.md, and: app-shell.tsx, page-header.tsx, breadcrumb.tsx, dropdown-menu.tsx, empty.tsx, error-state.tsx, the five app blocks, src/app/library (the stage and its width buttons). Report what exists. Continue unless recon contradicts this brief.

## Part 1. The pinned top row
- Page Header look toprow, inside Strip's panel: pinned to the panel's top (the panel's padding above it, 40), it stays put while the content under it scrolls. A thin rule appears under it only once the content has scrolled (none at rest).
- Content area: everything under the top row. When the content is shorter than that area it is centred both ways in it (so it grows from the centre); when taller it starts 40 under the top row and scrolls under it. Phone: the top row pinned, content starts 24 under it, never centred vertically (fixes Rui's "phone broken").

## Part 2. The view switcher
- Breadcrumb gets a switcher item: the current view as a quiet control on the muted fill (control corner, padding 0 by 8, 28 tall, 13 quiet text), with a chevron down icon (iconmcp, 16, quiet) at its end. Rui drew a plus; use the chevron (a plus reads as "add") and say so in the report. It opens Dropdown Menu (the existing piece and its pour animation), aligned to the switcher's start, listing the section's views; the current one checked. Arrow keys, Enter, Esc as Dropdown Menu does today.
- The first part (the section name, then the "/" separator 12 either side) has one min width, a token or constant set once, so the switcher starts at the same x on every page: measure the widest section name in the Maré nav ("Instructors") plus the separator and use that. Every page shows "Section / switcher", Settings included ("Settings / Profile").
- Views per block: Settings: Profile, Notifications, Lessons, Payouts, a separator, Danger zone (destructive text, as Dropdown Menu's destructive item). Table with filters: Overview, Upcoming, Past, Cancelled. Dashboard: Overview, Schools, Instructors. Empty states: Overview (as Table). Each view changes the content area in the demo (Settings shows each section's form; Table filters its rows; Dashboard can keep one view and show the others as the same layout with their title).
- Settings loses its section list column; the 400 form is the centred content. Phone: the switcher replaces the old Select.

## Part 3. Empty and error states (Rui's frame 73:5044)
The error message sits in a box like Sign in's fields: the warning icon (destructive) 20 above a 400 wide box (no fill, the field border, corner 6, padding 16), holding the title 13 medium and 12 below the line 13 quiet, both centred; 16 under the box a Secondary button "Try again" the box's full width. First run and No results get the same box with their own icon in quiet grey and their action (Primary for First run, Secondary for No results) the same width under it. Empty and Error State take this as a look ("box"), the old looks stay.

## Part 4. Fixes from the review
1. Night: the panel (`--sheet`) one more step above the Night page on the antonio scale, still under the Night ceiling; measure the panel against the sidebar's page and report it.
2. Library stage: a wider desktop width button (1440, scaled to fit if the page is narrower) beside the phone, tablet and desktop ones; the App Shell page opens Strip at it.
3. Consistency pass over the five app blocks and Sign in: same top row height and position, same panel padding, same gaps (40 panel, 32 between groups, 16 inside, 10 top row to controls). List anything that differed and what you changed.

## Do NOT
No site block changes. No change to Rail, Stepper or the site. No removal of a look, prop or state. No push, merge or remote.

## Checks
check:merge clean. Every route 200 Day and Night, no console errors. Blocks visual check: only the five app blocks, App Shell, Empty and Error State move; list them. Measure at 1440 and 1920 Day: the switcher's left edge identical on all five blocks; top row at the panel's padding; content centred in the area under the top row (equal space above and below, measured) on Settings, Empty states and Table; Table with 40 rows scrolls under a still top row. 390: top row pinned, content starts 24 under it, nothing cut off. Night: panel versus page contrast reported. Keyboard: switcher opens with Enter and Space, arrows move, Esc returns focus.

## Report
docs/briefs/REPORT-batch29.md, first line PASSED or FAILED. Numbered checklist for Rui with full clickable links on http://localhost:3390. Measurements, moved baselines, calls you made. Shots of each app block at 1440, 1920 and 390, Day and Night, with the switcher open on Settings. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch29/.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3390 > /tmp/w29-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3390/ answers (give up after 5 minutes and say so in the report), then stop.

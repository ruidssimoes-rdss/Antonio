# Batch 30b: fixes from Rui's review of Batch 30

## Goal
Rui reviewed Batch 30 on 1 Dec and asked for three changes before it ships: the whole Day base goes white (not only the app panel), the title under an eyebrow drops from 20 to 18, and the Day and Night switch in the sidebar foot becomes an icon button on the account row.

## How this runs
One headless session, continuing on branch `batch-30` in the worktree /Volumes/Rui-Storage/Projects/Antonio-w30 (no new branch, no new worktree). Port 3400: stop the server that is running there, rebuild, start it again at the end. Production build (clear `.next` before each build; build with `NODE_OPTIONS=--dns-result-order=ipv4first`). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or any other port. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3400` must pass at the end. Props, looks, states and tokens are added, never renamed or removed. No new dependencies. Icons from iconmcp only. Theme first.

## 0. Recon (read only)
Read CLAUDE.md, docs/briefs/REPORT-batch30.md, src/app/globals.css. List every place the Day off white #fcfcfb is used, in globals.css and anywhere else in src, public, scripts and docs (grep for fcfcfb in any letter case, and for uses of --antonio-50): which are Day surfaces, which are text or icons on a dark fill, which are Night, which are docs. Report the list. Continue unless recon contradicts this brief.

## Part 1. The Day base is white (theme)
Rui: the off white reads yellow beside white; he saw it on the sidebar's base and on the breadcrumb switcher's menu.
- In Day, every surface token that is #fcfcfb becomes #ffffff: the page (`--background`), `--card`, `--popover`, `--sidebar`, `--tooltip`, and any other Day surface recon finds. `--sheet` is already white, so in Strip the panel and the page are now the same colour and the panel is marked by its border alone: check that border still shows all the way round, Day, at 1440 and 390.
- In Day, text and icons on a dark fill that are #fcfcfb (`--primary-foreground`, `--sidebar-primary-foreground`, `--brand-foreground` and any other recon finds) become #ffffff too, so nothing in Day carries the yellow.
- Night does not change at all. If a Night token points at the same value, leave Night's value as it is.
- The `--antonio-50` step stays defined (tokens are never removed); say in its comment that Day surfaces no longer use it. The other warm greys do not change.
- Every Day token that sits on the base (rules, borders, field edges, muted, Secondary, hover, the sidebar hover, the selected nav row, quiet text) must still separate from white: measure each against #ffffff and against its old contrast on #fcfcfb. Step one only if it vanishes or fails (text under 4.5:1), and list each step.
- Anything outside the theme that hard codes the old value for Day (a meta theme colour, the landing, images drawn in code, the stage's backdrop, docs/brand.md's background value and its example numbers, the starter brand.css comments, check scripts, Foundations pages that print the colour) is updated to match and listed.
- CLAUDE.md: replace Batch 30's line about white being allowed only on the panel with one line: the Day base is white; the warm greys start at the first step above it.

## Part 2. The title under an eyebrow is 18
In the Text Library demo "Eyebrow, above a title" and in the docked panel demo's lesson, the title "Reading the waves" is 20 on 28 today. Make it 18 on 24, medium. Use an existing type step if the theme has 18 on 24; if not, add one named step in the theme and use it. Do not change Page Header's other titles anywhere else; say in the report how the demo gets the 18 (a size on Page Header, or Text) and that nothing else moved.

## Part 3. The theme switch is an icon on the account row
- App Shell `foot` rows take an optional action at their end: one icon button (ghost, the nav row's height, its own hover, its own Tab stop after the row, an `aria-label`). The row itself still opens its menu or link as today.
- The App Shell Library demo that shows the foot now shows ONE row: the account row "António Ferreira" with the theme icon button at its end: the moon in Day with the label "Switch to Night", the sun in Night with the label "Switch to Day". It flips the demo's own state, as the row did in Batch 30. Keep the demo's anchor id `two-row-foot` working and add `foot` as a second anchor; retitle the demo "Foot: account and theme". Taking several rows still works and stays in the prop notes, with no demo of its own.
- Phone and collapsed: the account row shows its icon; the theme icon button stays beside it.
- While here, check Rui's picture note: in Batch 30's shot the account row looked fainter than the row above it. Measure the foot row's text colour at rest against a nav row's at rest. They must match; fix if they do not and say what it was.

## Do NOT
No Night change. No change to the grey scale beyond what Part 1 names. No site block changes, no Batch 28 work. No removal or rename of a look, prop, state or token. No push, merge or remote. No edits outside this worktree except the copy of the report and shots named below.

## Checks
check:merge clean. Every route 200 Day and Night, no console errors. Blocks visual check: every Day baseline is expected to move (the base); say how many moved and confirm that NO Night baseline moved except App Shell's (the foot). If any other Night baseline moves, stop and find out why before refreshing baselines. API snapshot loses nothing. Measure, Day, 1440: the page, sidebar, an open Dropdown Menu, a Card, a Tooltip and the panel are all #ffffff; the panel's border against white; quiet text on white; the selected nav row against white; the title under the eyebrow 18 on 24; the foot row's text colour equals a nav row's. Keyboard: Tab reaches the account row, then the theme button; Enter or Space on the button flips it and its label.

## Report
docs/briefs/REPORT-batch30b.md, first line PASSED or FAILED. Then exactly this shape, short and plain, for a reader who does not code:
1. "What changed", three lines, one per part.
2. "Look at", a numbered list of three items (1 base, 2 title, 3 foot), each with ONE full clickable link on http://localhost:3400, the one thing to look at, and the shot's file name.
3. "Everything the white base touched", a plain list.
4. "Steps I had to make", only tokens that had to move, old to new, or the words "none".
5. "Calls I made", numbered, each with the other option in a few words. Keep it to real choices.
6. Measurements and moved baselines, last.
Shots in screenshots/batch30b/shots, taken at device scale 2 so nothing is small: 1-base-table-menu-open.png (http://localhost:3400/blocks/table-with-filters/preview at 1440 by 900, Day, the switcher's menu open), 1-base-landing.png (the landing, 1440 by 900, Day), 1-base-library.png (a Library piece page, Card, 1440 by 900, Day), 1-night-unchanged.png (the table page, Night), 2-title-18.png (the eyebrow demo, cropped close), 3-foot-day.png and 3-foot-night.png (the demo's sidebar foot, cropped close, taken from the demo element itself so it is not scaled down by the stage). Copy the report and the shots folder to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch30b/.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3400 > /tmp/w30-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3400/ answers (give up after 5 minutes and say so in the report), then stop.

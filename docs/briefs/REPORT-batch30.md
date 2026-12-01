PASSED

# Batch 30 report: Elísio readiness

Branch batch-30, worktree /Volumes/Rui-Storage/Projects/Antonio-w30, 1 Dec 2026. A production server of this branch is running on port 3400 (log /tmp/w30-server.log). Nothing merged or pushed, no remotes, no new dependencies. iconmcp was connected; the seven icons come from it. Props, looks and tokens were only added; the API snapshot only grew (App Shell: aside, contentAlign, foot; types AppShellAside, AppShellFootRow).

## Checks
- `npm run check:merge -- 3400` on a cleared `.next`: lint and rules clean, build clean, type check clean, blocks visual check 88 shots match, "all clean", exit 0.
- Route scan, Day and Night at 1440: 282 routes and 9 unknown addresses, 582 page loads, 0 problems (every route 200, no console errors; unknown ones 404 with the not found page). screenshots/batch30/routes-scan.txt.
- Keyboard: Tab from the lesson's last control ("Play the video") lands in the aside (PT), so the order is content, then aside. At 390 the aside's Sheet keeps Tab and Shift Tab inside it, and Esc closes it with focus back on its button (screenshots/batch30/trap.txt).

## Checklist for Rui
Day and Night: the moon or sun button top right of each page. The App Shell links open on the wide stage, scrolled to the demo.

1. Day panel white: http://localhost:3400/blocks/table-with-filters/preview. The panel is pure white beside the off white sidebar; borders, the switcher and fields still show on it. 01-day-panel-day.png (Night: 09-night-table.png).
2. 1A: http://localhost:3400/blocks/table-with-filters/preview. Pick Cancelled in the switcher: the one row table still starts right under the top row instead of floating in the middle. 02-1a-table-top.png
3. 2A: http://localhost:3400/blocks/settings/preview. "Settings / Profile": the switcher sits 12 after the slash, no wide gap. 03-2a-switcher.png
4. Eyebrow: http://localhost:3400/library/text#eyebrow. "Lesson 3 of 8" small, medium, quiet, in sentence case above the title "Reading the waves". 04-eyebrow.png
5. Full mark: http://localhost:3400/library/app-shell#full-mark. Top of the sidebar: the asterisk and "Maré" lockup drawn as given, no square, no second name. 05-full-mark.png
6. Docked panel: http://localhost:3400/library/app-shell#docked-panel. "Coach notes" beside the lesson behind one thin rule: its head on the same line as "Lessons / Reading the waves", PT / EN and 1x at its end, the notes scroll, "Ask the coach" pinned at the bottom. Try PT and EN. 06-docked-panel-day.png, 06-docked-panel-night.png. Phone: http://localhost:3400/library/app-shell/preview at a 390 wide window, the panel icon top right of the lesson opens it as a Sheet: 06-docked-panel-390.png
7. Two row foot: http://localhost:3400/library/app-shell#two-row-foot. Sidebar foot: "Theme  Day" (click it: Night) then "António Ferreira" (opens the account menu above), same height and hover as the nav rows. 07-two-row-foot.png
8. The seven icons: Volume, Play, Mail, Lock, Log in, Award, Coffee, at 32 and 16. 08-icons.png. Play shows live on the docked panel demo (item 6), "Play the video".
9. Brand check table: http://localhost:3400/r/antonio-brand.json shows the starter brand.css with check 2 now on both panels and Maré teal's numbers; the table itself is in docs/brand.md (two new rows: 5.5:1 on the Day panel, 5.2:1 on the Night panel). No shot (it is text).

## Measurements (screenshots/batch30/measure.txt, trap.txt)
- Panel, 1440. Day: panel #ffffff (1.03 against the page #fcfcfb); quiet text #696968 on it 5.50:1 (was 5.35 on the old panel); a rule #eaeae9 on it 1.20:1. Night: panel #353535 (1.34 against the page #1f1f1e, unchanged); quiet text #adadac 5.46:1; rule #40403f 1.18:1.
- Day tokens on white, against the old panel: border and field edge 1.20 (1.17), muted 1.06 (1.04), Secondary, selected and track 1.15 (1.12), hover 1.09 (1.06), control edge 1.61 (1.57), mark edge 3.95 (3.85). Every one separates a little more on white, so none needed a step.
- Switcher's left edge from the panel's left edge: Settings 119.8; Table with filters, Dashboard header and Empty states ("Bookings") 126.6. It now follows the section name (Batch 29 had 136 on all). "/" to switcher 12.0 everywhere; name to "/" 12.0.
- 1A: Table with filters' content starts 24.0 under the top row's bottom at both 900 and 1200 tall (the first table row 102.0 under it, after the controls row and the header row): the same gap. Dashboard header: 24.0 at both heights.
- Settings still centred: 193.0 above the form and 193.0 below at 900; 343.0 and 343.0 at 1200.
- Aside (in the Library demo at the wide stage, divided by its zoom 0.704): computed width 360px; its head row on the top row's line (0.0 apart), both 28 tall, both blocks 84.6; the "Ask the coach" field's bottom 41.5 above the panel's outer edge (40 padding, the 1px border, rounding from the zoom); the body scrolls on its own (827 of 706); it is an `<aside>` (complementary) named "Coach notes" by its title; one 1px rule, no shadow, no fill of its own. Same in Night.
- Two row foot: both rows 28 tall, the same as a nav row, 4 apart.
- 390: no sideways scroll; the aside's Sheet opens from the end, 360 wide (30 of the page left showing), a dialog named "Coach notes", its notes scroll. The foot rows in the menu Sheet show their icons only (sun, account), 28 tall, nothing cut off.

## Moved baselines
32 files in tests/blocks, in the baselines commit: settings (4), table-with-filters (4), dashboard-header (4), empty-states (16), app-shell (4).
- Day, 1440 and 390, every app block and App Shell: the white panel.
- Table with filters and Dashboard header: 1A (Table's Night 1440 moved 76,737 pixels; at 390 it was never centred, so only 2A moved there).
- Every app block, Night: 2A only (740 to 1,021 pixels: the switcher moving left).
- App Shell: 2A, and the three new demo rows now sit between Strip and Rail.
- Sign in and every site block matched; nothing there moved.

## The check script's real output
In /tmp/w30-app, a throwaway folder (a package.json, tsconfig.json, globals.css and a components.json pointing @antonio at http://localhost:3400/r/{name}.json):

```
$ npx shadcn@latest add @antonio/label @antonio/kbd @antonio/antonio-check --yes
✔ Created 3 files:
  - src/components/ui/label.tsx
  - src/components/ui/kbd.tsx
  - scripts/antonio-check.mjs
$ node scripts/antonio-check.mjs --record
António check: recorded 3 files in antonio-installed.json.
$ (label.tsx edited: data-app="elisio" added on its data-slot line; nothing changed upstream)
$ node scripts/antonio-check.mjs
António check: 3 António files in this app, against http://localhost:3400/r/{name}.json

Unchanged (safe to overwrite): 2
  scripts/antonio-check.mjs
  src/components/ui/kbd.tsx

Changed upstream only (safe, will update): 0

Edited locally (overwrite would lose work): 1
  src/components/ui/label.tsx

Move each edit into a file of the app's own that wraps or composes the piece, put the António file back, then add with overwrite.
exit 1
```

The other two paths, in a copy (/tmp/w30-app2), marked as simulations: with kbd recorded as an older copy (what an upstream change looks like) it listed kbd under "Changed upstream only" and exited 0; with no antonio-installed.json it listed the differing file under "Edited locally (no record: cannot tell an edit from an upstream change)" and exited 1.

How it works and its limit, as the docs say it: `--record`, run right after an add, writes antonio-installed.json with a hash of each António file as installed. Later a file that differs from the registry but still matches its record was changed upstream only; one that no longer matches was edited in the app. A file with no record cannot be told apart, so it is listed as edited, to be safe. The limit: the record is only as good as when it was taken. Record after an edit and that edit looks like the installed state, so record again after every add and never in between. brand.css is skipped on purpose: it is the one António file an app is meant to edit.

## Calls I made (say if you want them the other way)
1. The 1A prop is `contentAlign` on App Shell, "center" (default) or "top". Other option: a prop on a separate content part.
2. The aside's head and foot pad 24 at the sides, not the panel's 40, since it is 360 wide; top 40 so it sits on the top row's line, foot 40 from the bottom like the content. Other option: 40 all round (280 left for the notes).
3. The aside head's rule appears only once its body scrolls, as the top row's does. Other option: always shown.
4. Both demo controls (PT / EN and 1x) sit in the one control slot, side by side. Other option: one of them.
5. The send button uses the existing ArrowUpIcon, not an eighth new icon. Other option: add "send" from iconmcp.
6. `foot` is a new prop (rows with an optional menu) beside `settings`, which keeps working. On a phone the rows show icons only, as the brief said, even though the menu Sheet has room for names. Other option: names on a phone too.
7. On desktop the foot rows show their names without icons, like every Strip row. Other option: icon and name.
8. The theme row in the demo flips its own "Day"/"Night" label, not the site's theme, so the Library page does not change under the reader. Other option: wire it to the real theme.
9. A row with a menu keeps `data-slot="nav-item"` so the list's one hover glides to it (found while measuring: the menu trigger had taken the slot over).
10. The aside below 1024 sits in a Sheet at 360 (full width less 30 on a phone). Other option: the Sheet's stock three quarters.
11. Full mark compact (a phone, or Rail folded) clips to 28 from the start with no logo; with a logo, the logo. In Strip the sidebar only goes compact on a phone, since Strip does not fold.
12. Text's eyebrow demo sits above a Page Header title at level 2, 4 apart. Other option: above a Card title.
13. --size-breadcrumb-section stays in globals.css, now unused, since tokens are never removed.
14. Award comes from iconmcp's commerce set ("award"); Volume is "volume" (a speaker cone with two waves), not "speaker-wave", which is a loudspeaker box.
15. Library demo rows take an `id` (and `anchorAt`), so a link with #name opens the stage on that demo. Needed for the links above; not a piece.
16. The installer (packages/cli) learns the short name `check`, and its README says how to update safely.

## Skipped
- The icons page lists twelve sample icons, not every icon, so the seven were not added there (the brief said only if it lists them). 08-icons.png shows them.
- No site page shows docs/brand.md, so item 9 links the served starter brand.css instead.

## Commits
Part 1; Part 4; Parts 2 and 3 (App Shell, Breadcrumb, Text, the two blocks); Library demos, entries, docs/blocks.md, marks; Parts 5 and 6; the foot row slot fix and demo notes; the baselines, registry and API snapshot; the docked demo's anchor; this report and the changelog.

## Shots
screenshots/batch30/shots (copied with this report to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch30/): the eleven named in the brief. Beside them: measure.txt, trap.txt, routes-scan.txt, check-output.txt and the scripts that made them (shots.mjs, measure.mjs, trap.mjs, aside-width.mjs, scan.mjs, look.mjs).

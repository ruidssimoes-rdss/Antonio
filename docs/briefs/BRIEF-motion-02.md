# Motion 02: Motion timing table and Sidebar code sample match Motion 01

## Goal
The Motion foundation page's timing table and the Sidebar piece's code sample show what Motion 01 actually built. Docs follow code; no motion changes.

## 0. Recon (read-only, no writes)
Work on a new branch `motion-02` off main. Read, report briefly, then continue to step 1 unless something contradicts this brief:
- CLAUDE.md (motion rule) and src/app/globals.css (motion variables: --ease-drum, --ease-even, --duration-overlay, --duration-quick, --duration-move, --duration-theme, --grain).
- docs/briefs/REPORT-motion-01.md, in full. It is the record of every timing that shipped, including the literal ones listed under "Literal numbers".
- src/app/foundations/specimens.tsx: the Motion timing table.
- src/app/foundations/foundations.tsx: `motionCode` (already updated in Motion 01, use it as the reference for wording).
- src/app/library/pieces.tsx: the Sidebar entry's code string.
- src/app/library/demos/sidebar.tsx: the live Sidebar demo (three folding groups: Projects, Library, Recents).

## 1. Implementation
Touch only src/app/foundations/specimens.tsx and src/app/library/pieces.tsx.

1. **Motion timing table** (specimens.tsx). Rewrite the table rows so every row matches what Motion 01 shipped: code panel, screen size highlight, Day and Night circle reveal, landing drum, tooltip drop in, ticks ripple, the one moving highlight (Tabs, single toggle groups, menus), Switch squish and drag, Slider spring, Sidebar give back, Sidebar folding groups. Each row names the motion variable from globals.css where one exists; where the shipped value is literal (per the report's "Literal numbers"), show the value as built. Remove any row for motion that no longer exists. Keep the table's existing layout, columns and styling; only the rows change. Add a reduced-motion column or note only if the table already has one.
2. **Sidebar code sample** (pieces.tsx). Replace the Sidebar entry's code string with code that matches src/app/library/demos/sidebar.tsx as it now is: the trigger in the inset's own header, the three folding groups built with Collapsible inside SidebarGroup, chevron that turns. Shorten for reading (no demo-only wrappers like the fixed-width box) but nothing in the sample may contradict the demo.

## 2. Do NOT
- No changes to any motion, component, variable, demo or globals.css.
- No edits outside the two files above, apart from this run's report.
- No new dependencies.
- No em or en dashes in any text or comments.
- No git merge, push or remote changes. Commit on `motion-02` only.

## 3. Verification checklist
- `npm run build` clean, type-check clean.
- `/foundations/motion` renders in Day and Night; every table row traces to a variable in globals.css or a literal listed in REPORT-motion-01.md.
- `/library/sidebar` code panel shows the new sample; it reads the same as the demo next to it (same groups, same trigger place).
- Screenshots at 1920 wide: Motion foundation table (Day and Night), Sidebar page with code panel open (Day and Night), saved to screenshots/motion02/.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Style or text change seems to do nothing | stale .next | delete .next and rebuild |
| Code panel shows old sample | pieces.tsx has more than one Sidebar string (e.g. demo and usage) | update every Sidebar string that shows in the code panel |
| Table row with a number nobody can trace | value invented or carried over | take it from globals.css or the report, else drop the row and list it |

## 5. Report back
Write docs/briefs/REPORT-motion-02.md: files changed, each table row with its source (variable or report line), anything skipped or uncertain. Commit brief, report, code and screenshots on `motion-02` with a plain message (no attribution lines).

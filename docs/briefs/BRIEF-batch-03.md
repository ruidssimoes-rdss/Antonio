# Batch 03: site polish (header lab, toggle, live tiles, copy prompt, reduced motion page, leftovers)

## How this runs
One headless session on branch `batch-03` (made off main at c571cad), in /Volumes/Rui-Storage/Projects/Antonio. Batch 04 runs at the same time in a separate worktree (/Volumes/Rui-Storage/Projects/Antonio-wt, branch `batch-04`) adding new pieces to src/app/library/pieces.tsx and src/components/ui. To keep the two merging cleanly: do NOT edit the piece entries in src/app/library/pieces.tsx (reading is fine; adding one exported helper at the end is fine), and do not touch src/components/ui/search-input.tsx, toast.tsx, meter.tsx or select.tsx. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. Ports 3210 and 3212 hold stale servers; use port 3220 and a production build. No em or en dashes. Example content stays in the Maré world. No personal pronouns in site copy (no I, my, you, your).

## Read first
CLAUDE.md, src/app/globals.css, top 10 lines of CHANGELOG.md, docs/briefs/BRIEF-fix-07.md, docs/briefs/REPORT-fix07.md.

## 0. Recon (read-only)
Report in the report's first section: the site header (src/components/site-header.tsx, site-header-bar.tsx, theme-toggle.tsx, piece-search.tsx) with every height, gap, padding and edge measured at 1920 and 1440; the Library overview (src/app/library/overview.tsx) toolbar; the tile (src/components/tile.tsx); the workbench toolbar (src/app/library/workbench.tsx); the Motion section's page list (src/app/motion/motion.tsx); and how reduced motion is read (src/components/ui/use-reduced-motion.ts).

## Part 1. Header lab (no change to the live header)
Rui wants the header polished but has paused the wordmark, so the wordmark stays the plain "António" text. Build a lab page at /lab/header (not linked anywhere, noindex) that shows the full site header in three versions, stacked, each at full width over a sample of the Library page under it, Day and Night (a switch on the lab page sets the theme of all three):
- A, tidied as is: wordmark left, section switch centred, search and theme toggle right, full bleed. Every control the same height (28, the controls size), one gap value, gutters equal on both sides, header 56, its bottom edge only shows once the page scrolls (fade 150).
- B, contained: same parts, but the header's content sits on the page content's width so the wordmark lines up with the page title below and the toggle with the page's right edge. Edge on scroll as A.
- C, grouped: wordmark and section switch together on the left (16 apart), search and theme toggle on the right, contained as B. Edge on scroll as A.
The section switch keeps its current look and behaviour (dock, fluid hover, names on touch). Search keeps ⌘K. Each version is a real, working header (links, Cmd K, theme toggle). Measure and print each version's numbers in a small caption under it. Nothing in the live header changes in this batch.

## Part 2. Library toggle next to the filter (Rui's pick L)
On /library the List and Grid toggle leaves the title row and sits directly after the All Types filter, 8 apart, on the filter's row. The title row keeps only the title. Same sizes, same behaviour, same stored choice. Check 1920, 1440, 1024, 390.

## Part 3. Live tiles in the Library grid (list F, Rui's H20)
Each Library grid tile's well shows a quiet miniature of the real piece instead of its icon:
- Miniatures live in a new file, src/app/library/miniatures.tsx, keyed by slug. A piece without a miniature keeps its icon (Batch 04's new pieces arrive without one; that is expected).
- A miniature is the real piece at a small size (scaled down, no new styling), inert at rest (no focus, no pointer, aria-hidden), centred in the 150 well, with the well's padding kept. Content from Maré.
- Hover or keyboard focus on the tile wakes it: the one natural motion the piece has plays once (a switch flips, a slider moves, a spinner spins, a menu row highlights), on the existing motion variables. At rest nothing moves. Reduced motion and touch: no wake, still image only.
- The tile's other behaviour (fills swap, arrow, mark after the name) stays as in Fix 04 and Fix 06. Remove the icon grow for tiles that show a miniature.
- Every piece on main gets one. Where a piece cannot sit still small (Toast, Dialog, Sheet, Drawer, Lightbox, Command), draw it in its open state, static and inert.
- Keep the grid fast: miniatures render only when the tile is near the viewport.

## Part 4. Copy prompt on each piece page (Rui's H22)
In the workbench toolbar, next to the code copy, add "Copy prompt": it copies a ready prompt for an agent building with António. Built from the piece's own fields (no edits to the entries): name, import line(s) from its code, the use lines, the code sample, and one closing rule line: "Use António tokens and pieces only; no new colours, sizes or radii." Plain text, no pronouns. Copy shows the same done state as the code copy. Also on Foundations and Motion pages if they have a code panel, built from their own fields.

## Part 5. Reduced motion page (Rui's H18)
A new Motion page, "Reduced motion", last in the Motion list and on the Motion overview with its own still plate and icon (iconmcp). It states the rule in plain words and lists every moving thing in António with what it does with reduced motion on, taken from CLAUDE.md and the code (highlights jump, content only fades, theme swaps at once, spinners slow to 3s, springs off, page slides become fades, tiles do not wake). Its stage shows four live examples side by side with the stage's Reduced motion switch: Switch, Select (Genie), the moving highlight, and a page slide. Code panel shows how a piece reads it (the hook and the motion-reduce variant).

## Part 6. Leftovers
- Sidebar filter field: while a section list scrolls, align the field's right edge with the rows (they end 16 short of it now). One class.
- Context Menu demo: make the trigger card focusable (tabIndex 0 with the focus style other cards use) so Esc returns focus to it.

## Do NOT
- No new dependencies. No changes to the live header, motion variables, hover colours, the Genie or the sidebar width.
- No edits to piece entries in pieces.tsx or to search-input, toast, meter, select ui files (Batch 04 owns them).
- No push, merge or remote.

## Checks
Build, type-check and lint clean. Every changed page 200 in Day and Night, no console errors. Keyboard pass on the toggle, tiles, Copy prompt and the lab headers. Reduced motion pass. Sheets in screenshots/batch03/ (split above 8000px), each shot labelled:
- batch03-header-lab.png: A, B, C at 1920 and 1440, Day and Night, top of page and scrolled.
- batch03-toggle.png: Library title and filter rows at 1920, 1024, 390, Day and Night.
- batch03-tiles.png: the full grid at 1920 Day and Night, plus 2x crops of 12 tiles at rest and woken.
- batch03-copy-prompt.png: the toolbar with the new button, and the copied text for Button and Data Table pasted under it.
- batch03-reduced-motion.png: the new page at 1920 Day and Night, switch off and on.
CHANGELOG lines dated the day of the run, one per part. Report docs/briefs/REPORT-batch03.md: recon, what changed per part, the pieces drawn open for Part 3, Calls I made.

## Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Grid janks on scroll | Every miniature mounted at once | Render near the viewport only |
| Miniature steals focus or clicks | Inner controls still interactive | inert plus aria-hidden on the miniature wrapper |
| Miniature looks unlike the piece | Restyled for size | Scale the real piece; never restyle |
| Lab header B misaligned | Measured against the viewport, not the content column | Use the same max width and padding as the page content |

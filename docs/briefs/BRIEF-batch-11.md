# Batch 11: Rui's picks from the decision sheet, his six notes, two labs on /motion

## Goal
Everything Rui answered on 29 Nov lands on one branch: the sheet's picks, the sidebar shade, honest Updated marks, a roomier Library grid, the split header, plus two labs on /motion (overlay entrances, Animated Icon) that he picks from before anything rolls out. Main must stay mergeable at the end.

## How this runs
One headless session on branch `batch-11`, made off `main` (2b6e1b5, live), in the worktree /Volumes/Rui-Storage/Projects/Antonio-w11. Use port 3230 and a production build. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder or ports 3210 to 3220. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. No personal pronouns in site copy. The rules check, ESLint, the API snapshot and `npm run check:blocks` must pass; when a part changes a block on purpose, refresh only that block's baseline in the same commit and say why in the report. Icons only from iconmcp (mcp__iconmcp); if it is not connected, stop and say so. Use António's tokens for every value; where a value has no token, add the token in src/app/globals.css (that is the one place values are written).

## 0. Recon (read only)
Read CLAUDE.md, CHANGELOG.md, docs/blocks.md, docs/briefs/LOOKS-for-Rui.md, docs/briefs/AUDIT-batch06.md, docs/briefs/AUDIT-batch10.md, src/app/globals.css, src/components/tile.tsx, src/components/site-header-bar.tsx, src/components/site-header.tsx, src/app/library/layout.tsx, src/app/library/overview.tsx, src/app/library/sidebar.tsx, src/app/blocks/overview.tsx, src/components/ui/app-shell.tsx, src/components/ui/sidebar.tsx, src/components/ui/copy-button.tsx, src/components/icons.tsx, src/app/motion/*. Find where the New and Updated marks come from today (sidebar, Library grid, Cmd K) and note it. Continue unless something contradicts this brief; then stop and report.

## Part 1. The decision sheet (docs/briefs/LOOKS-for-Rui.md)
Do every item as Claude picked it (the bold **Pick** line), S1 to S28 and E1 to E25, with these exceptions from Rui:
- **E11:** the Tile is outer radius 6, padding 2, inner well radius 4 (concentric, 4 + 2 = 6). One change in src/components/tile.tsx covers Library and Blocks; the link overlay follows the outer radius.
- **E10:** the three hovers are muted on the page, the menu hover inside menus, and inside sidebars the darker nav hover from Fix 03 (find it in CHANGELOG and globals.css). Write the three into CLAUDE.md.
- **E16: skip.** It waits for the overlay lab (Part 6).
- E23 therefore covers E17 to E20 and E25 only.
"Leave as is" picks change nothing in code; the ones that say "write it into CLAUDE.md" (S11, S12, S13, S16) do that. S9 stays for a later batch.

## Part 2. App Shell sidebar shade (note 1)
In Night every app block shows the sidebar as a near black panel, darker than the main area. Match the António site: the sidebar sits on the same background as the page, separated only by its border. Fix it once, in the Sidebar tokens in globals.css or in app-shell.tsx, never per block. Check Day too (same rule). Refresh the affected block baselines in this commit.

## Part 3. Updated marks from one source (note 2)
Today some pieces changed recently show no mark (Chart) while untouched ones still do (Calendar, Checkbox). Make one source file, for example src/lib/marks.ts: each entry is a piece or block slug, `new` or `updated`, the date, and the release it ships in. The site version in package.json is the current release. A mark shows only while its release is the current one and it is under 30 days old. The sidebar, the Library and Blocks grids and Cmd K all read this file and nothing else; remove every other mark source. Write the rule into CLAUDE.md: every batch that adds a piece adds `new`, every batch that changes one adds `updated`. Then mark every piece and block this batch touches as `updated` (new ones as `new`), and clear the stale ones.

## Part 4. Library grid, 4 per row (note 3)
- Library: 4 tiles per row at lg (was 5), 3 at sm, 2 below sm (phones stay 2). The well grows in proportion, about 190 tall (was 150), and the miniatures scale up to fill it. No extra content in any tile.
- Blocks stays 3 per row (five blocks; 4 would leave one alone).
- Check App Shell, Alert Dialog and Action Bar tiles. If one still does not read, crop its miniature to the part that matters (the dialog, not the dimmed page; the bar, not the screen). List what you cropped.

## Part 5. Header at wide screens (note 5)
- Overview pages (/library, /foundations, /motion, /blocks, /get-started, /): header as now, centred.
- Pages with the section sidebar (piece, Foundations, Motion and block pages): header full width. Wordmark at the left edge above the sidebar, the tabs centred in the window, Get started, theme and search at the right edge.
- Moving between the two animates 300ms on --ease-even, transform and opacity only (no layout jank, nothing else on the page moves). Reduced motion: no animation, it just changes.
- The header's bottom border is back on every page and meets the sidebar's right border cleanly: same border token, no gap, no double line at the corner.
- The page column and sidebar stay as they are.
- Screenshots at 1280, 1440, 1920, Day and Night, of /library and /library/button, plus a 5 frame strip of the move at 1920 (Library to Button). Rui will judge whether the wordmark's travel feels loud; if it clearly does in your frames, also build a crossfade version behind a single constant in site-header-bar.tsx and screenshot both, labelled A (move) and B (crossfade).

## Part 6. Lab: overlay entrances (note 4), on /motion only
Add a Motion page "Overlay entrances" (lab). Nothing outside this page changes. On it, live, a Popover, Hover Card, Tooltip and Select for each option:
- **A.** Grows from its trigger: scale from about 0.96 plus fade, 150 on --ease-even, exit 100. Transform origin at the trigger.
- **B.** Same as A plus a 4px travel away from the trigger.
- **C.** Fade only (the control).
And for Toasts:
- **A.** A small Genie from the bottom right corner (the Genie family the menu uses, see use-genie), settling in 150 to 300, with the stack peel (H13) in the same family.
- **B.** Today's slide up (the control).
Rules for every option: no bounce, no overshoot; reduced motion fades only. Each option labelled with its letter so Rui can answer "overlays A, toasts A". Dialog's open (E16) is shown next to option A at 150 for him to judge in context.

## Part 7. Lab: Animated Icon (note 6), on /motion only
Build the piece src/components/ui/animated-icon.tsx and a Motion page "Animated icons" (lab). The site's header, tiles and Copy Button stay unchanged until Rui picks.
- Same paths, stroke and 16 grid as the static iconmcp icon; the first and last frame match the static icon exactly. Animate parts of the same SVG (stroke draw, a rotation, a part sliding), no new artwork, no animation library.
- One gesture per icon, played once on hover or focus, 300 to 400 on António's curves. Never loops. Reduced motion: no motion at all.
- The proof set: the four header tab icons (Library, Foundations, Motion, Blocks from site-header-bar.tsx, shown at their real 14px and at 28px) and Copy Button's copy to check swap (shown inside a real Copy Button).
- Write the rule on the page as a proposal, and nowhere else yet:
  - Allowed: header tab icons; Library and Blocks tiles when they wake (the play replaces today's 28 to 36 grow, never both); empty state illustrations, only when the empty state appears because of something the person did (a search that finds nothing), never on page load; result swaps (copy to check, upload to done, loading to done: the loading itself stays the Spinner, only the done moment plays).
  - Not allowed: sidebar and nav row icons; icons inside buttons, inputs, menus and tables, except a result swap; status and alert icons; anything that loops on its own.
- Library entry, demo, miniature and registry item for Animated Icon, marked `new`.

## Do NOT
- No rollout of Part 6 or Part 7 outside their Motion pages. No E16.
- No new dependencies except what Part 4 to 7 truly need (say why in the report).
- No renamed or removed props on any piece (the API snapshot guards it).
- No push, merge or remote. Do not touch the main folder or ports 3210 to 3220.

## Checks
Build, lint, rules check, type check, API snapshot, check:blocks all clean. Every route 200 in Day and Night with no console errors. Contrast numbers for E1 to E6 re-measured and listed. Reduced motion checked on Parts 5, 6 and 7.

## Screenshots for Rui (screenshots/batch11)
One contact sheet PNG per part, named by part, Day and Night side by side: Part 1 before and after for each E item that changes the look; Part 2 one app block in Night before and after; Part 4 the Library at 1440 and the three checked tiles; Part 5 as listed; Parts 6 and 7 a frame strip of each option.

## Report
docs/briefs/REPORT-batch11.md: each part, what changed, what was skipped and why, baselines refreshed and why, Calls I made. CHANGELOG lines dated the day of the run.

# Batch 15: App Shell that feels native (fold, brand line, phone options) and Card with every look and slot

## Goal
The App Shell's sidebar folds like a rail that was always there, its brand and account line up with the nav icons, and Rui gets three phone layouts to pick from by letter. Card gains both looks and both slots from the Batch 13 lab.

## How this runs
One headless session on branch `batch-15`, made off `batch-14`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w15. Use port 3260 and a production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3250. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. No personal pronouns in site copy. `npm run check:merge -- 3260` must pass at the end (build once first so the type check finds Next's generated types); refresh a block's baseline only when this batch changes it on purpose, in the same commit, and say why. Pieces keep their props (add, never rename or remove). Rui's four Blocks habits are law: fixes go in the pieces (Sidebar, App Shell, Card), never in a block. Icons only from iconmcp. Every piece and page this batch changes gets an `updated` mark in src/lib/marks.ts.

## 0. Recon (read only)
Read CLAUDE.md, CHANGELOG.md, docs/briefs/REPORT-batch11.md, REPORT-batch13.md, REPORT-batch14.md, src/components/ui/sidebar.tsx, app-shell.tsx, brand-mark.tsx, card.tsx, src/app/library/card-lab.tsx, src/app/library/demos/app-shell.tsx and sidebar.tsx demo, and every block that uses App Shell. Record, with numbers, what moves today when the sidebar folds at 1440: the x of each nav icon, the brand mark and the account avatar, open and folded, at 0, 75, 150, 225 and 300ms. Continue unless something contradicts this brief; then stop and report.

## Part 1. The fold, native (Sidebar piece, so App Shell, the blocks and /library/sidebar all get it)
Rui: "the open and close almost snaps shut and shifts some of the icons; neater if the icons never shift at all, as though they were native to the collapsed nav in the first place."
- Every icon in the sidebar (nav rows, group actions, the brand mark, the account avatar) sits in one fixed icon column whose centre has the same x open and folded. Nothing in that column moves, sizes or blinks at any point of the fold.
- Folding only narrows the sidebar to that column: the labels, counts, group titles and chevrons to the right of the icons are clipped by the narrowing edge and fade (150), they do not reflow, wrap or slide. Opening reverses it.
- The width glides 300 on --ease-even, transform or width with the content not relaying out per frame; no snap at either end. Reduced motion: it changes at once.
- Row hover and active fills in the folded rail are a square around the icon, centred on the same column; open, they span the row as now. Tooltips with the label show on the folded icons, using the site's overlay entrance.
- Cmd B and the fold button behave as now.
Measure again as in recon and put both tables in the report: every icon x must be identical in every frame.

## Part 2. Brand and account on the icon line
- Open and folded, the brand mark's centre sits on the icon column, the brand name starts where the nav labels start. Same for the account avatar and the account name at the foot.
- Sizes follow so they line up: if the 28 Brand Mark and the 32 avatar cannot sit on a column that fits the 16 nav icons, pick one column width for all three and say what you chose and why. Use Sidebar's own button parts; no hand built rows (this also settles sheet item E15).

## Part 3. Phone layouts, a lab to pick from
Rui does not know where to begin on phone, so show him three, live, in a "Phone" section at the foot of /library/app-shell, each in a 390 by 844 frame, Day and Night, with the Table with filters content (Bookings) and the same nav:
- **A. Top bar and drawer.** Top bar: menu button, page title, one action. The menu opens the whole sidebar (same nav, brand, account) as a sheet from the left with a scrim.
- **B. Bottom tab bar.** Up to four main sections as icon and label tabs at the bottom (the active one marked like the sidebar's active row), a fifth tab "More" opening a sheet with the rest of the nav and the account. Top bar: page title and one action.
- **C. Title switcher.** Top bar: the page title is a button that opens a short list of the sections (the Popup piece), plus one action. No drawer.
In all three: the right panel and the takeover open full screen with a back control; safe areas respected; nothing smaller than a 44 tap target. Build each as an App Shell layout option behind a single prop that only the lab uses for now (for example `phoneLayout`, added, default today's behaviour), so the pick can roll out by changing the default. Each labelled by its letter. Do not change any block's phone layout yet.
Also fix what is plainly broken at 390 today in the current phone layout (overlaps, cut text, controls off screen) without redesigning it, and list what you fixed.

## Part 4. Card: both looks and both slots (Rui picked all of the Batch 13 lab)
Add to the Card piece, all additive, defaults unchanged so every existing card looks the same:
- `look`: "default" (today) or "plain" (border and content only, no header bar, no footer rule).
- Icon slot: a CardIcon part for the header, the tinted square from the lab's C (Brand Mark family, the Primary-tinted fill).
- Media slot: a CardMedia part that bleeds to the card's edge at the top, inset and cornered as the lab's D (concentric with the card).
Each works with either look. Replace the lab section on /library/card with real examples of A to E built from the piece, update its demo, miniature, docs and registry item, and the Copy prompt picks them up. Delete src/app/library/card-lab.tsx once nothing uses it (to the Bin: `osascript -e 'tell application "Finder" to delete POSIX file "<absolute path>"'`).

## Do NOT
- No change to any block's phone layout (Part 3 is a lab). No renamed or removed props. No new dependencies. No push, merge or remote. Do not touch the main folder, other worktrees or ports 3210 to 3250.

## Checks
`npm run check:merge -- 3260` clean. Every route 200 in Day and Night, no console errors. The fold measured frame by frame at 1440 (Part 1 tables). Reduced motion on Parts 1 and 3. Phone lab at 390 in Day and Night.

## Screenshots (/Volumes/Rui-Storage/Projects/Antonio/screenshots/batch15, copied into the main project's folder)
part1 (fold frames at 0, 75, 150, 225, 300ms, before and after, with a vertical guide line through the icon column), part2 (brand and account on the line, open and folded), part3 (A, B, C at 390, Day and Night, closed and with the drawer, More sheet or switcher open), part4 (Card A to E from the piece).

## Report
docs/briefs/REPORT-batch15.md: each part, the measurements, what Part 3 fixed in today's phone layout, baselines refreshed and why, Calls I made. CHANGELOG lines dated the day of the run. When done, leave a production server of this branch running on port 3260 for Rui.

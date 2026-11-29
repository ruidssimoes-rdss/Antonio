# Batch 13: Rui's review notes (113 to 133), the H numbers, a Card lab

## Goal
Fix what Rui flagged on the review sheet (docs/briefs/REVIEW-batch12.md on branch batch-12; the pictures are in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch12), correct the H numbers in the docs, and show him a Card lab to pick from. Nothing from the Batch 11 Motion labs rolls out here.

## How this runs
One headless session on branch `batch-13`, made off `batch-11` (which holds Batch 11's finished work), in the worktree /Volumes/Rui-Storage/Projects/Antonio-w13. Use port 3240 and a production build. Commit per item with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3230. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. No personal pronouns in site copy. The rules check, ESLint, the API snapshot and `npm run check:blocks` must pass; when a fix changes a block on purpose, refresh only that block's baseline in the same commit and say why. Rui's four Blocks habits are law: a block never styles itself, a need becomes a piece change; props are added, never renamed or removed. Icons only from iconmcp. Every piece or block you change gets an `updated` mark in the marks source Batch 11 made (read CLAUDE.md for the rule).

## 0. Recon (read only)
Read CLAUDE.md, CHANGELOG.md, docs/briefs/REPORT-batch11.md, the review sheet and its pictures for each item below, and the files each item names. Continue unless something contradicts this brief; then stop and report.

## Part 1. Fix first
- **128 Table with filters.** With the side panel open at 1440, the filter bar folds into a column and the table loses Level, Date and Price. Fix: the filter bar stays on one row and every column stays. When the main area would get too narrow for the table, the side panel sits over the right of the list (no dimming) instead of pushing it; with room, it pushes as now. Fix in App Shell, Filter Bar or Data Table, never in the block. Check 1280, 1440, 1920.
- **126 Sign in and 130 Empty states.** At 390 the stage's state switch runs its labels together and overlaps. Fix in src/app/blocks/stage.tsx: at narrow widths the switch fits its labels (use the Segmented Control piece; if it cannot fit three labels, let it scroll sideways or drop to a Select), labels never touch or overlap. Check every block with states at 390 and 1440.
- **115 Slide to Confirm.** While dragging, the label stays put and the thumb slides over the words. Fix: the label fades out where the thumb has passed (a mask that follows the thumb), so the thumb never sits on letters. In Night the disabled thumb reads lighter than the enabled one: disabled must read less active than enabled, in Day and Night, the same way other disabled controls do.

## Part 2. The rest of Rui's notes
- **116 Hold to Confirm.** On done the button gets narrower and its right edge jumps. Fix: the button keeps its width from rest through hold to done (the done label sits centred in the same width).
- **119 Toolbar dock magnify.** The grown button rises past the dock's outline. Fix: cap the scale so the grown button and its neighbours stay inside the dock outline. Nothing leaves its box.
- **120 Search expands.** On the demo page the closed square sits at the right and grows leftward. Fix: on the demo page it sits at the left and grows rightward. Add an optional prop for the grow direction (start or end), keeping today's behaviour as the default so toolbar placement stays right aligned.
- **122 Reduced motion page.** At 1440 the stage cuts the list after about six of its thirteen rows. Fix: the stage is tall enough to show all thirteen rows at 1440 without scrolling inside it. If that makes the page awkward, split the list in two columns instead; say which you did.
- **129 Dashboard header.** At 1440 the chart card runs into the stage's bottom edge. Fix: the chart card has bottom room inside the stage, the same as the stage's other edges. Layout classes only.
- **132 Brand layer.** Add to section 3 of Get started a Day and Night sample of a Button, a Badge and a focus ring in the Maré teal from brand.css, scoped to the sample only (the site's own accent does not change). Label it plainly, for example "With this brand.css".
- **133 App Shell at 390.** The demo's page header squeezes ("Lessons booked for this week." wraps to three lines beside New slot) and booking names cut off. Fix: below sm the page header stacks, title above and the action below it, in the Page Header piece so every page gets it; booking names wrap instead of truncating at 390.
- 124 and 127 were covered by Batch 11; check they are, and say so.

## Part 3. The H numbers in the docs
Rui's list H, the real numbers: H2 Popup, H5 Prompt Box, H6 Context Meter, H7 Rolling Counter, H8 Slide to Confirm and Hold to Confirm (one item, two pieces), H9 Image Compare, H23 /llms.txt and the .md page per piece. The others stand: H11 Toolbar dock magnify, H12 Search expands, H13 Toast stack peels, H18 Reduced motion page, H20 Live tiles, H22 Copy prompt.
Write these into CHANGELOG.md next to the lines that built each (Batch 04 for the pieces, Batch 07 for H23), into docs/briefs/REPORT-batch04.md and REPORT-batch07.md as a short "H numbers" note at the top, and wherever else a doc names an H item. Do not rewrite history beyond adding the numbers.

## Part 4. Card lab (pictures only, no rollout)
At the foot of /library/card, a section titled "Lab" (nothing else on the site changes, the Card piece's API does not change yet). Show, live, in Day and Night, with Maré content:
- **A. Default look:** today's card with its header bar and footer.
- **B. Plain look:** border and content only, no header bar, no footer rule.
- **C. Icon slot:** the default card with a tinted icon square in the header (the Brand Mark family; icon from iconmcp).
- **D. Media slot:** an image that bleeds to the card's edge at the top, its corners stepped in so they stay concentric with the card.
- **E. Plain plus media:** B and D together, the way a feature grid or a lesson card would use it.
Each labelled by its letter. Build them from tokens, as the Card piece would; this is a preview of slots, not new pieces.

## Do NOT
- No Batch 11 lab rollout (overlay entrances, toasts, Animated Icon, E16). No changes to the Card piece's API. No new dependencies. No push, merge or remote. Do not touch the main folder, other worktrees or ports 3210 to 3230.

## Checks
Build, lint, rules check, type check, API snapshot, check:blocks all clean. Every route 200 in Day and Night, no console errors. Each fix checked at the widths its item names.

## Screenshots for Rui (/Volumes/Rui-Storage/Projects/Antonio/screenshots/batch13)
One sheet per item, named by its review number (`128-...png`, `115-...png` and so on), before and after side by side, Day and Night, at the widths the item names; frame strips for 115, 116 and 119. One sheet `card-lab.png` with A to E, Day and Night. One overview `00-all.png`.

## Report
docs/briefs/REPORT-batch13.md: each item by its number, what changed, anything skipped and why, baselines refreshed and why, Calls I made. CHANGELOG lines dated the day of the run.

# Batch 12: Rui's review sheet for what went live this morning (report only)

## Goal
Rui has not walked anything from last night's batches. Give him one review sheet, pictures first, so he can look at each item and answer by number. This batch changes no site code.

## How this runs
One headless session on branch `batch-12`, made off `main`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w12. **Read only on the site code: no edits under src/, scripts/, public/ or registry files, no build.** Batch 11 is running beside you in Antonio-w11: do not touch it, its port 3230, the main folder or ports 3210 to 3220. Screenshot the live site at https://antonio-ui.vercel.app (main 2b6e1b5) with the Playwright the repo already has; no new dependencies. Commit only the review file. No push, merge or remote. No em or en dashes. Plain words, no jargon: Rui is not a developer.

## 0. Recon
Read CLAUDE.md, CHANGELOG.md, docs/briefs/BRIEF-batch-03.md to BRIEF-batch-09.md and REPORT-batch03.md to REPORT-batch09.md. Map each item below to what was built and where it lives on the site. Rui's list H numbers are named in those briefs and reports (for example H12 Search expands, H13 Toast stack peels, H18 Reduced motion page, H20 live tiles, H22 Copy prompt, H11 Toolbar dock magnify); find the rest the same way. If an H number cannot be found, say so in the sheet instead of guessing.

## The items, numbered from 113 in this order
1. List H, built: H2, H5, H6, H7, H8, H9, H11, H12, H13, H18, H20, H22, H23.
2. Blocks wave 1: Sign in (its three states), Settings, Table with filters (side panel and the New booking takeover), Dashboard header, Empty states (its three states).
3. G1 Install registry (Get started page, /llms.txt, one /r/ item), G2 Brand layer, G3 App Shell and Brand Mark.

## For each item
- Number, name, one line on what it is.
- The live link (full https address, tappable on a phone).
- What to try, one line (hover this, press Tab, drag that).
- Screenshots at 1440, Day and Night side by side; add a phone width (390) shot for Blocks and App Shell. For anything that moves, a 4 frame strip.
- Claude's eye, one line: anything that looks off, slow, inconsistent with the rest of the site, or that batch 11 already changes (say which part). Do not fix anything.

## Output
- docs/briefs/REVIEW-batch12.md: the sheet, grouped H, Blocks, G, numbered 113 onward. At the top, a three line summary: how many items, how many with a flag, which flags Claude would fix first.
- Screenshots in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch12, one contact sheet PNG per item named `113-<slug>.png`, plus one overview sheet `00-all.png` with a small thumbnail of every item and its number.

## Do NOT
- No code changes, no build, no new dependencies, no fixes. No push, merge or remote.

## Checks
Every link in the sheet returns 200. Every item has its screenshots. Commit REVIEW-batch12.md with a plain message.

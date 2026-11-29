# Batch 10: foundations audit, second pass (report only, no fixes)

## How this runs
One headless session on branch `batch-10`, made off `batch-09`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w10. Use port 3300 and a production build. REPORT ONLY: no edits to src, scripts, docs other than the two files below, CHANGELOG or config. Commit the two files with a plain message (no AI attribution lines). Never merge, push or touch remotes. No em or en dashes.

## Read first
CLAUDE.md, src/app/globals.css, docs/briefs/AUDIT-batch06.md and REPORT-batch06.md (the first audit and its 40 Look items), REPORT-batch08.md, REPORT-batch09.md, scripts/check-rules.mjs.

## Part 1. Audit what came after the first audit
docs/briefs/AUDIT-batch10.md, same format as AUDIT-batch06.md (numbered lines: file and line, rule, fix, class Rule or Look), covering everything Batch 07, 08 and 09 added or changed: the registry and brand files, Get started, llms.txt and the .md pages, App Shell, Brand Mark, the Table option, the Blocks section, the five blocks, the new checks. Same ten areas as the first audit (raw values, Night ceiling, weights and fonts, motion, contrast measured in Day and Night, keyboard and focus, icons, copy, code health, consistency), plus Rui's four Blocks habits. Also re-check the first audit's 40 Look items: still true, already gone, or changed.

## Part 2. Rui's decision sheet
docs/briefs/LOOKS-for-Rui.md: every open Look item from both audits, grouped (Contrast, Colour, Radius and size, Motion, Type, Copy, Code), each in plain words for someone who is not a developer: what it is, where it shows (a page link on the site), what changes if fixed, and Claude's pick (one of: fix as described, leave as is, or a named alternative) with one line of why. Put the picks that need no taste first ("safe yes"), then the ones that change how something looks ("your eye"). Also add the open layout question: piece, Foundations and Motion pages sit 131px right of the header at 1920 (the sidebar shell versus the header container); give two options in plain words and a pick.

## Checks
Build passes on the branch (unchanged code). Every page 200 in Day and Night, no console errors, at 1440 and 390. Contrast is measured from rendered colours, not guessed.

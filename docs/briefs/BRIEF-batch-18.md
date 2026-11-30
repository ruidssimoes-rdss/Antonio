# Batch 18: the size token pass (sheet item S9), no visible change

## Goal
The roughly 175 sizes written as exact pixels in brackets (heights, widths, gaps, the 1.5px focus outline width) come from named tokens in globals.css, so a later density mode can change them in one place. Not one pixel of the site changes.

## How this runs
One headless session on branch `batch-18`, made off `batch-22`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w18. Use port 3290 and a production build (clear `.next` before each build). Commit per group with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3280 and 3320 to 3330. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. `npm run check:merge -- 3290` must pass at the end (build once first). Props are added, never renamed or removed. No new dependencies.

## 0. Recon
Read CLAUDE.md, docs/briefs/AUDIT-batch06.md (old 22) and AUDIT-batch10.md (new 4), scripts/check-rules.mjs. List every bracketed size in src/components/ui, src/components/blocks, src/app and the theme, grouped by what it is (control heights, icon sizes, well and stage heights, panel widths, gaps, outline widths, one-offs). Before changing anything, shoot the pixel baseline: every route at 1440 and 390, Day and Night (the route scan's list), into a folder outside the repo.

## Part 1. Name the sizes
Add named size tokens to globals.css's theme, grouped and commented by purpose (for example control heights, icon sizes, the focus outline width, panel widths), reusing Tailwind's spacing scale wherever a value already equals a step. A size used once that is truly one-off may stay, with a one line reason in the rules check allowlist.

## Part 2. Use them
Replace the bracketed values with the tokens, group by group, a commit per group. After each group, re-shoot the affected routes and compare with the baseline: zero changed pixels (antialiasing noise under the visual check's threshold aside). Any difference: undo that replacement and list it.

## Part 3. Guard it
The rules check fails on new bracketed pixel sizes outside globals.css, except allowlisted lines with a reason. Prove it with a throwaway file, then remove it.

## Do NOT
- No visible change, anywhere. No renamed or removed props. No push, merge or remote.

## Checks
check:merge clean. The full baseline compare at the end shows zero changed routes.

## Report
docs/briefs/REPORT-batch18.md: the token list with what each is for, how many sizes moved to tokens, what stayed and why, the final compare result. CHANGELOG lines dated the day of the run. When done, leave a production server of this branch running on port 3290.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3290 > /tmp/w18-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3290/ answers (give up after 5 minutes and say so in the report), then stop.

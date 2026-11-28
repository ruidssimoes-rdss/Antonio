# Batch 06: foundations audit and lint

## How this runs
One headless session on branch `batch-06`, made off `batch-05`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w06. Batch 07 (registry, brand layer, llms.txt) runs at the same time in another worktree off batch-05, adding files under src/app/get-started, public/, scripts/ and a registry file at the root, and editing package.json scripts. Stay out of those: do not edit package.json except to add lint dependencies and a lint script entry (Batch 07 will add its own scripts; keep your edit to the "lint" line and devDependencies). Use port 3260 and a production build. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. Rui is away and reviews later, so: report everything, fix only what the rules already decide, and hold anything that would change how something looks.

## Read first
CLAUDE.md, src/app/globals.css (all tokens, the motion variables, the Night ceiling), top 15 lines of CHANGELOG.md, eslint.config.mjs, docs/briefs/REPORT-batch03.md and REPORT-batch05.md (if present).

## Part 1. Audit (report only, no edits)
Check every file in src/components/ui, src/components and src/app against CLAUDE.md and globals.css, and the running site in Day and Night at 1920, 1440 and 390. Write docs/briefs/AUDIT-batch06.md with one numbered finding per line: file and line, the rule it breaks, the fix, and a class: **Rule** (the rules already decide the fix, nothing visible changes or the change only restores the rule) or **Look** (the fix would change how something looks or behaves; Rui decides). Cover:
1. Raw values: hex, rgb, oklch or hsl literals outside globals.css; arbitrary Tailwind values for colour, size, radius, spacing, shadow or duration ([#...], [13px], [7px] and the like) where a token or scale step exists.
2. Night ceiling: any Night value lighter than antonio 300 #e2e2e1. Pure black anywhere.
3. Weights other than 400 and 500. Fonts other than Inter.
4. Motion: durations and curves not on the motion variables; anything that moves on page load or resize; reduced motion gaps; springs outside Slider, Switch, Genie and Slide to Confirm.
5. Contrast: text and essential UI under WCAG AA (4.5:1 text, 3:1 large text and UI parts) in Day and Night, including muted text, placeholders, disabled states and status tones. Measure, do not guess.
6. Keyboard and focus: every interactive element reachable, Focus E visible on keyboard only, Esc and focus return on every popup, no focus traps, labels on icon buttons.
7. Icons: anything not from src/components/icons.tsx; lucide imports.
8. Copy: em or en dashes, personal pronouns in site copy, outside library or brand names, examples outside the Maré world.
9. Code health: unused exports, files and dependencies; duplicate helpers doing the same job; dead demo code; TypeScript any.
10. Consistency: the same thing done two ways (two hover styles, two card paddings, two empty states).
Commit the audit file on its own.

## Part 2. Lint that guards the rules
Make `npm run lint` and the build enforce the rules from now on:
- Fix ESLint so it runs clean on the current code apart from findings you list (the 3 errors and 4 warnings already on main: fix them if they are Rule class).
- Add custom rules (a small local ESLint plugin in eslint/ or a script in scripts/check-rules.mjs, whichever is simpler and fast): no colour literals outside globals.css, no arbitrary Tailwind values for colour, radius, font weight, duration or shadow (allow a short, commented allowlist for the few that are genuinely needed, each with its reason), no lucide-react imports, no font weights other than 400 and 500 in classes, no em or en dashes in src text and comments.
- Wire it so `npm run build` fails when a rule breaks (prebuild script or next.config), and say how in the report.
- The rules must pass on the code as it stands after Part 3; anything still breaking is either fixed (Rule) or allowlisted with a reason and listed as Look.

## Part 3. Fix the Rule findings
Fix every Rule finding from Part 1. Do not fix Look findings. Commit. Re-run the checks.

## Do NOT
- No change to any look Rui picked: colours, sizes, radii, motion, layouts. If a fix would change a pixel Rui can see, it is Look.
- No new runtime dependencies (dev dependencies for lint are fine).
- No push, merge or remote. Do not touch /Volumes/Rui-Storage/Projects/Antonio (the main folder) or ports 3220 and 3240.

## Checks
Build, type-check and lint clean. Every page 200 in Day and Night, no console errors, at 1920 and 390: /, /library, three piece pages, /foundations, /motion, /blocks, /get-started. Before and after screenshots of 10 pages where Rule fixes landed, compared pixel by pixel; any difference over a few pixels means the fix was Look: revert it and list it. Sheet: /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch06/batch06-diff.png. CHANGELOG lines dated the day of the run. Report docs/briefs/REPORT-batch06.md: counts per class, what the lint now enforces and how, the Look list in plain words for Rui (what it is, why, what would change), Calls I made.

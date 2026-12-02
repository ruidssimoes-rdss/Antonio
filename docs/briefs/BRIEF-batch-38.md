# Batch 38: Three small calls from Batch 36

## Goal
Rui answered the three open calls from Batch 36:
1. Marketing blocks' section titles go back up: they take Page Header's size "heading" (18). The 13 medium page title stays for app pages.
2. Menubar becomes exactly 6, 2, 4 (outer, padding, inner) so the Corners Nesting figure shows a real piece that matches the rule exactly.
3. The Day and Night photo is replaced by Rui's own generated surf image. No credit needed, since it is his.

## How this runs
- One headless session in the worktree /Volumes/Rui-Storage/Projects/Antonio-w38, branch batch-38, cut from batch-37 (it holds 32 to 37).
- Never commit to main or another batch branch. Port 3450. Never touch 3410 to 3440, other worktrees, the main folder or other ports.
- Build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`. Start it at the end and leave it running: `nohup npx next start -p 3450 > /tmp/w38-server.log 2>&1 < /dev/null &!`.
- Commit per part with plain messages. No AI attribution lines.
- Never merge, push or touch remotes.
- No em or en dashes. No new dependencies. Public copy has no personal pronouns.

## Guardrail
- Pieces that may change: menubar.tsx (two classes), and page-header.tsx only if a size prop has to be added; it may already have one. Nothing else under src/components/ui.
- No token value changes.
- No arbitrary values in brackets.

## 1. Marketing section titles
- The blocks whose section titles became 13 in Batch 36 take Page Header's "heading" size (18): FAQ, Feature grid, Pricing, Section header, Steps, and Sign in's headline.
- Use Page Header's existing size prop if it has one. If it has none, add a size prop ("page" default, "heading") without changing the default.
- Rebaseline those six blocks only. Show at 1920 and 390 that nothing else moved.

## 2. Menubar 6, 2, 4
- Change the bar's padding from p-0.75 to p-0.5. Change the trigger's py-0.5 to py-0.75 so the bar stays 28 tall and the trigger fills it, as Batch 36's report describes.
- Check every use of Menubar: the library demo, blocks and Foundations. Nothing else may move but the Menubar's own baselines.
- On the Corners page, Nesting's tags now read 6 outer, 2 padding, 4 inner. Drop the "1 off the sum" caption. Menubar leads the figure; the menu example stays second, as now.

## 3. The photo
- Rui's image is at /Volumes/Rui-Storage/Projects/Antonio-scratch/surf-generated.jpg (1792 by 1008, a surfer at sunset).
- Copy it to public/foundations/surf.jpg and use it, as an import with next/image as now, in place of surf-silas-baisch.jpg everywhere on Day and Night. Crop for the frames as before.
- Remove surf-silas-baisch.jpg and its code comment credit.
- If the file is not there, stop this part and say so under "Needs Rui". Do not keep looking.

## Checks
1. `npm run check:merge -- 3450` must be clean. Only the six marketing blocks' and Menubar's baselines may move; list each.
2. /foundations/corners, /foundations/day-and-night, /blocks/pricing and /library/menubar load with no console errors, Day and Night.
3. Put the guardrail diff in the report: `git diff --stat batch-37 -- src/components/ui src/app/globals.css`.
4. Save shots to screenshots/batch38/shots: Corners at 1920 Night, Day and Night at 1920 Day, Pricing at 1920 and 390 Day.

## Report back
- Write docs/briefs/REPORT-batch38.md. The first line is PASSED or FAILED.
- Next comes "For Rui to check", with the links on 3450 and one line each. Then "Calls". Then "Needs Rui". Keep it short.
- Add one dated line at the top of CHANGELOG.md.
- Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch38/.
- Leave 3450 running.

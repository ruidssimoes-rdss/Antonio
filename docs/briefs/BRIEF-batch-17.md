# Batch 17: Blocks wave 2, the site blocks

## Goal
Seven blocks for the marketing side of a product built on António: Site nav, Footer, Section header, FAQ, Feature grid, Steps, Pricing. Built only from pieces, under Rui's four habits, in the calm editorial look. Rui reviews later; build each so it can stand as it is.

## How this runs
One headless session on branch `batch-17`, made off `batch-15` (it runs beside Batch 16; the two are merged after), in the worktree /Volumes/Rui-Storage/Projects/Antonio-w17. Use port 3280 and a production build (clear `.next` before each build). Commit per block with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3270 (Batch 16 runs at the same time on 3270; never build while its build runs if you can see one). If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. No personal pronouns in site copy. Maré world content (the surf school: Ericeira, lessons, instructors, weather holds). Placeholder person name Tomás Amaro. `npm run check:merge -- 3280` must pass at the end (build once first). Icons only from iconmcp. No new dependencies.

**Rui's four habits are law** (CLAUDE.md, docs/blocks.md): blocks import pieces and never paste their code; no one-off styling in a block, a need becomes a piece change (added props only); piece APIs stay stable; every block has its visual check baselines (1440 and 390, Day and Night, each state), refreshed in the commit that adds the block.

## 0. Recon
Read CLAUDE.md, docs/blocks.md, src/app/blocks/* (overview, stage, prompt, habits), the five wave 1 blocks, the Card piece (Batch 15 gave it `look`, CardIcon and CardMedia), Accordion, Stepper, Badge, Button, Brand Mark, Navigation Menu, Sheet, Separator, Segmented Control, src/lib/marks.ts. Continue unless something contradicts this brief.

## The blocks
Look: calm, editorial, minimal; generous space; type and spacing from António's scales; no gradients, no glow, no coloured accent bars, no one sided borders. Each works at 390 and 1440, Day and Night, with reduced motion.
1. **Site nav.** Brand Mark and name, four links, one primary action. At phone width the links fold into a menu button that opens a Sheet. Active link state.
2. **Footer.** Brand and one line, three or four link columns, small print row (copyright, a quiet credits link if one exists). Stacks on phone.
3. **Section header.** Title, one short line under it, optional action; left aligned and centred options as a prop on a piece if a piece needs it, not in the block.
4. **FAQ.** Section header plus Accordion, six Maré questions. Optional two column layout at wide widths.
5. **Feature grid.** Section header plus six Cards using CardIcon, three across at desktop, one on phone. A second state using CardMedia instead of icons.
6. **Steps.** Section header plus three or four numbered steps (booking a lesson), horizontal at desktop, vertical on phone, built on Stepper or Item.
7. **Pricing.** Section header, a Segmented Control for monthly or yearly, three plans as Cards (plain look), one marked as the popular plan with a Badge, each with a short list and one action. Prices change with the switch (Rolling Counter if it reads well).

For each: a block file in src/components/blocks, its page and preview, stage states where it has them, its miniature on the Blocks grid, registry item, Copy prompt (reads habits.ts), `new` mark, baselines. The Blocks page groups blocks into "App" (wave 1) and "Site" (wave 2).

Any piece change a block needs: added props only, the piece's own demo and docs updated, listed in the report.

## Do NOT
- No styling inside blocks beyond layout classes. No renamed or removed props. No push, merge or remote. Do not touch other worktrees or ports 3210 to 3270 (Batch 16 runs at the same time on 3270; never build while its build runs if you can see one).

## Checks
check:merge clean (lint, rules check including the blocks rule, type check, build, check:blocks). Every route 200 in Day and Night with no console errors.

## Screenshots (/Volumes/Rui-Storage/Projects/Antonio/screenshots/batch17, in the main project's folder)
One sheet per block: 1440 and 390, Day and Night, each state.

## Report
docs/briefs/REPORT-batch17.md: each block, the pieces it uses, any piece changes, Calls I made, anything that wants Rui's eye. CHANGELOG lines dated the day of the run. When done, leave a production server of this branch running on port 3280.

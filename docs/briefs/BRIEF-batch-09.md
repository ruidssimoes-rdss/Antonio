# Batch 09: blocks stay pure (Rui's four habits), then ready to merge

## How this runs
One headless session on branch `batch-09`, made off `batch-08`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w09. Use port 3290 and a production build. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. Maré world. No personal pronouns in site copy. The rules check (scripts/check-rules.mjs) and ESLint must pass.

## Rui's four habits (write them into CLAUDE.md as the Blocks rules, in his words, tidied)
1. Blocks import pieces and never paste their code in.
2. No one-off styling inside blocks: if a block needs something new, it becomes a piece change.
3. Piece APIs stay stable: add props, never rename or remove one (a removal needs Rui's word).
4. Every block has a quick visual check, so a piece change that shifts a block shows up at once.
And the why, one line: blocks use pieces only through their props and the tokens, so an improved Button or Table flows into every block and shell on its own.

## Read first
CLAUDE.md, docs/blocks.md, docs/briefs/REPORT-batch08.md, src/components/blocks/*, src/components/ui/app-shell.tsx, table.tsx, data-table.tsx, scripts/check-rules.mjs, scripts/registry.mjs.

## Part 1. Fix what breaks habit 2 today
Found by Claude in batch-08 (check for more of the same in every block and in app-shell.tsx):
- sign-in.tsx: a hand-made logo square (`size-10 rounded-lg bg-primary ... [&_svg]:size-5`) that copies App Shell's brand row. Make one piece, Brand Mark (src/components/ui/brand-mark.tsx: the logo on a Primary square, sizes default 28 and lg 40, reads the brand layer), use it in App Shell's brand row and in Sign in. Library entry, demo, miniature, registry item. App Shell must look exactly as before.
- empty-states.tsx: a hand-made bordered box around a Table (`rounded-xl ring-1 ring-border`) and a header row override (`hover:bg-transparent`). Use what the Table or Data Table piece already offers for a bordered table; if neither does, add it to the piece as a prop (for example `bordered` on Table), and make header rows never take the row hover inside the piece. No className overrides on piece parts in the block.
- Any other block className that sets colour, background, border, ring, radius, shadow, type size or weight, or reaches into a piece's children (`[&_...]`, data-slot selectors): same treatment.
Every fixed block must look the same as before (pixel compare at 1440, Day and Night); list any difference and why.

## Part 2. Guards, so it stays this way
- **Habit 1 and 2 in the rules check.** In scripts/check-rules.mjs add a blocks rule for src/components/blocks: only layout classes are allowed (flex, grid, gap, padding and margin on the spacing scale, width, height, max and min sizes, position, overflow, display, alignment, order, the responsive and state prefixes on those). Fail on colour, background, border, ring, radius, shadow, font size, weight, tracking, opacity, transition, animation classes, arbitrary selectors (`[&`, `*:`), and imports from anywhere but @/components/ui, @/components/icons, react and the chart library. Allowlist entries need a reason, as now.
- **Habit 3 in the registry script.** scripts/registry.mjs writes an API snapshot (docs/api-snapshot.json: for each ui file, its exported names and, for each exported component, its prop names, read with the TypeScript compiler). The build fails if a name or prop disappears or is renamed; additions just update the snapshot. To remove one on purpose, the snapshot is edited by hand in the same commit (that edit is the visible sign Rui agreed).
- **Habit 4, the visual check.** `npm run check:blocks`: builds nothing itself; against a running server (port as an argument), screenshots every block and App Shell at 1440 in Day and Night (each block's states too: Sign in's three, Empty states' three), and compares with baselines in tests/blocks/ (committed PNGs). Fails on any difference above a tiny threshold and writes a diff image. Refreshing after an improvement on purpose is one step: `npm run check:blocks -- --update` refreshes every baseline, and `npm run check:blocks -- --update sign-in` only the named block. When the check fails it lists which blocks changed, where the diff images are, and prints the exact refresh command to copy, so a real update never gets stuck behind it. The refreshed PNGs go in the same commit as the piece change, so the history shows what moved and why. Use Playwright as a dev dependency (or the one already used by the check scripts, if it can run from npm). Run it now to make the baselines, then once more to prove it passes, then change one piece on purpose (Button padding) to prove it fails with a diff, and put the piece back.

## Part 3. Docs
docs/blocks.md: the four habits, how each is guarded (which check, how to run it), and how to add a block. Get started gains one line under For agents: blocks follow the same rules, link to the doc via its .md page or llms.txt (add the habits to /llms.txt's rules too).

## Do NOT
- No look changes. No push, merge or remote. Do not touch the main folder or ports 3220 to 3280.

## Checks
Build, lint, rules check, type-check, check:blocks all clean. /blocks, every block page, /library/app-shell, /library/brand-mark 200 Day and Night, no console errors. Report docs/briefs/REPORT-batch09.md: what Part 1 found and fixed, the before and after pixel compare, how each guard works and the proof it fails when it should, Calls I made. CHANGELOG lines dated the day of the run.

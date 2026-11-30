# Batch 18 report: the size token pass (sheet item S9)

Branch `batch-18` (off `batch-22`) in /Volumes/Rui-Storage/Projects/Antonio-w18, port 3290. Run on 30 Nov 2026 on the Mac mini.

## Checks

- `npm run check:merge -- 3290` after a clean build on a cleared `.next`: lint and rules (307 files) clean, build clean, type check clean, blocks visual check: 88 shots match their baselines, "all clean", exit code 0.
- Full baseline compare at the end: 281 routes, 1124 shots against the baseline: 1116 identical; the other 8 are the noise floor, each difference inside the same box as when the untouched build was shot twice (the landing clock, 4 shots, about 140 pixels at the time; the /library Data Table tile at 1440 and 390 Day; Image Compare at 1440 and 390 Day, about 50 pixels). Zero changed routes.
- Every changed class, old against new, rendered with the real globals.css and compared on every computed style: 112 distinct pairs, 109 identical; the other 3 are custom properties (`[--lh:28px]` to `[--lh:--spacing(7)]`, `[--lh:36px]`, `[--gap:0.75rem]`), which the browser keeps as written, so they read `calc(0.25rem * 7)` instead of `28px`. Used in a calc they give the same pixels (checked: 120.391, 13 and -108 on both sides), and no script reads them as numbers. This check covers what page shots cannot see: open menus, tooltips, focus outlines, sheets sliding.
- A production server of this branch is running on port 3290.

## Recon

Read CLAUDE.md, AUDIT-batch06 item 22 (old 22), AUDIT-batch10 item 4 (new 4) and scripts/check-rules.mjs. Counted with the same pattern the new rule uses: 231 bracketed pixel or rem sizes in src outside globals.css (the "about 175" in the audit plus the ones added since, plus arbitrary properties such as `[--lh:28px]`), and 2 more in globals.css itself (the Focus E outline rules). Nothing in src/components/blocks. By what they are:

| What | Count | Examples |
| --- | --- | --- |
| Row heights (menus, selects, lists, the sliding hover mark) | 30 | `h-[30px]`, `translate-y-[30px]`, `grid-rows-[repeat(var(--rows-3),30px)]`, `h-[26px]` |
| Focus outline width | 12 | `outline-[1.5px]` (10), `outline: 1.5px` in globals.css (2) |
| Small control parts (pills, thumbs, beak, ticks, switch, tooltip padding) | about 40 | `h-[22px]`, `w-[22px]`, `calc(100%-1.75px)`, `h-[7px]`, `h-[18px] w-[32px]`, `py-[5px]` |
| Rings | 7 | `ring-[3px]` (stock) |
| Blurs | 7 | `backdrop-blur-[6px]` (5), `blur-[1.2px]` (2) |
| Page frame, stages, code panels, tiles | 18 | `max-w-[calc(1280px+3rem)]`, `w-[262px]`, `h-[max(640px,calc(100dvh-208px))]`, `h-[150px]` |
| Demo and miniature widths and heights | about 45 | `w-[420px]`, `w-[60rem]`, `h-[480px]`, `h-[844px] w-[390px]` |
| Drawings (Foundations and Motion art) | 16 | `w-[120px]`, `w-[7px]`, `left-[76px]` |
| Grid columns with fixed tracks | 6 | `grid-cols-[40px_1fr]`, `grid-cols-[140px_160px_1fr]` |
| Small one-offs and nudges | about 35 | `p-[3px]`, `-right-[5px]`, `top-[-10px]`, `translate-y-[2.5rem]`, `[--gap:0.75rem]` |

Pixel baseline shot before any change: 281 routes (the route scan's list, less /llms.txt, which is text), each at 1440 and 390, Day and Night, full page, reduced motion, animations held: 1124 shots in /tmp/w18/base, outside the repo. The same build shot a second time to learn which shots move on their own (the noise floor, below).

## Part 1. The tokens

In globals.css, one `@theme` block under the type steps, each group commented by its job. Classes read them with the variable form, `h-(--size-row)`, not a named utility like `h-row`: the class merger (`cn`) treats the variable form exactly as it treated `h-[30px]`, so a `className` passed in still overrides it; it does not know custom named utilities, and conflicts would have stopped resolving.

| Token | Value | For |
| --- | --- | --- |
| `--size-row` | 30px | A row in a menu, select, combobox or list, and the hover mark that slides from row to row (menus, Select, Combobox, Autocomplete, the Library's list view, miniatures, Foundations specimens) |
| `--size-row-label` | 26px | A menu's group label |
| `--size-pill` | 22px | Small pills: the header tabs, the Library's view switch, the icon lab's buttons, the Slider's value tag |
| `--size-thumb` | 22px | The long side of the Slider's and Image Compare's thumb |
| `--size-tick` | 7px | The Slider's major tick and the Stepper's plain mark |
| `--size-beak` | 22px | The tooltip beak's width |
| `--size-beak-tuck` | 1.75px | How far the beak tucks under the bubble |
| `--size-tooltip-y` | 5px | Tooltip padding, one line |
| `--size-tooltip-y-stacked` | 7px | Tooltip padding, stacked (a hint, the Context Meter) |
| `--size-focus` | 1.5px | Focus E, the keyboard outline's width (classes and the two rules in globals.css) |
| `--size-page` | 1280px | The content width |
| `--size-page-gutters` | 1280px + 3rem | The content width with px-6 a side (every section's main, the header's inset) |
| `--size-library-nav` | 262px | The Library's nav column |
| `--size-stage` | 640px | A piece's workbench is never shorter than this |
| `--size-stage-block` | 560px | A block's stage is never shorter than this |
| `--size-stage-offset` | 208px | What sits above a stage (header and page head), taken off the window height |
| `--size-stage-min` | 480px | The workbench's least height when stacked |
| `--size-code-panel` | 360px | The stacked code panel's height |
| `--size-code-block` | 560px | A block page's code |
| `--size-tile` | 150px | Tiles in the Library and Blocks grids |
| `--size-tile-lg` | 190px | The large tiles |
| `--blur-glass` | 6px | The tooltip's glass and labels over images |
| `--blur-faint` | 1.2px | Faded words in a Motion drawing |

Everything else uses Tailwind's own scales, as the brief asked where a value already equals a step: the spacing scale is 4px a step and takes quarter steps, so `h-[30px]` became `h-7.5` where 30 is not a row, `p-[3px]` `p-0.75`, `w-[420px]` `w-105`, `translate-y-[2.5rem]` `translate-y-10`; inside a calc or a grid template it is `--spacing(n)` (`grid-cols-[--spacing(10)_1fr]`, `bottom-[calc(100%+--spacing(1.5))]`); `ring-[3px]` became `ring-3`. The Switch's sizes went to the scale too (`h-4.5 w-8`, `h-3.5 w-6`), like every other control, which already sits on scale steps (buttons are `h-7`).

The registry's theme item (antonio-theme) reads the `@theme` blocks, so installers get the tokens with the pieces that read them (public/r rebuilt in its own commit).

## Part 2. The moves

231 bracketed sizes before, 17 after. 214 moved: 97 classes now read a named token, 117 moved to a Tailwind scale step. Plus the 2 focus rules in globals.css now read `--size-focus`. Six commits, one per group:

| Commit | Group | Routes re-shot (each at 1440 and 390, Day and Night) | Result against the baseline |
| --- | --- | --- | --- |
| 1af0d45 | Part 1, the tokens | (no class reads them yet) | |
| 1d465c7 | Focus outline width | 26 | 3 shots differ, all Image Compare noise |
| a0474c8 | Rows | 22 | 2 differ, both the /library Data Table miniature noise |
| 014b701 | Small control parts, rings, blurs, nudges | 87 | 7 differ, all noise (landing clock, Data Table miniature, Image Compare) |
| 7cfd1a5 | Page frame, stages, tiles | 26 | 1 differs, Data Table miniature noise |
| 071ac84 | Demos, drawings, landing, grid tracks | 63 | 8 differ, all noise |

No replacement had to be undone.

The noise floor, from shooting the untouched build twice: 7 of 1124 shots differ by themselves. The landing (4 shots, about 120 pixels): its clock ticks. /library (3 shots across runs, 600 to 3900 pixels, always one box at the Data Table tile): the miniature measures its columns while the page loads, so its headers sometimes shrink to "Stu..." (screenshot pair in /tmp/w18/lc-base.png and lc-base2.png while this machine keeps /tmp). Image Compare (about 50 pixels, one thin strip near the handle). Every difference in the group and final compares was checked against these boxes.

## What stayed, and why

17 bracketed sizes, each allowlisted in scripts/check-rules.mjs with its reason:

- Skeleton's code sample in pieces.tsx (`w-[150px]`, `w-[100px]`) and the tooltip glass sample on the Motion page (`backdrop-blur-[6px]`): text shown on the page. Changing it would change the page, so it stays. The Skeleton demo itself moved to `w-37.5` and `w-25`; the sample still says 150 and 100 and renders the same. Your call whether the samples should move to the new form later (a visible text change).
- Chart's `border-[1.5px]` (stock, the tooltip's dashed indicator, used once).
- Input Group's `ml-[-0.3rem]`, `ml-[-0.15rem]` and the `mr` pair (stock nudges of 4.8 and 2.4, off the scale).
- Drawer's eight sizing variables (stock: `[--bleed:3rem]`, `[--peek:1rem]`, the content width and height, and the closed position 2px past the edge), read by its swipe code.
- Animated Icon's `[transform-origin:8px_8px]`: the centre of the 16 unit icon drawing, not a page size.

Not judged at all, by design: `0px` and `1px` (the hairline, as in `border` and `h-px`: `w-[calc(100%+1px)]`, `h-[calc(100%-1px)]` stay), em values (they follow the type: the drum's `tracking-[-0.02em]` and `gap-x-[0.25em]`), breakpoints written in brackets (`min-[390px]:`), and radius, shadow, font and motion, which have their own rules.

## Part 3. The guard

New `size` rule in scripts/check-rules.mjs (runs in lint and before every build): a pixel or rem value in brackets, in a utility (`h-[31px]`) or an arbitrary property (`[--x:12px]`), anywhere in src except globals.css, fails with "bracketed size; use a size token from globals.css (h-(--size-row)) or a spacing step (h-7.5)", unless an allowlist line gives a reason.

Proof with a throwaway file (src/components/size-guard-throwaway.tsx, then deleted): one class list with `h-[31px] w-(--size-row) gap-[0.5rem] [--x:12px] min-[390px]:block border-[1px] tracking-[-0.02em]`. The check failed with exit 1 on exactly three: `h-[31px]`, `gap-[0.5rem]` and `[--x:12px]`; the token, the breakpoint, the 1px hairline and the em value passed. File removed, check clean again.

## Worth your eye

- AUDIT-batch06 item 22 and AUDIT-batch10 item 4 are closed by this batch, except the allowlisted stock and sample lines above.
- Sizes written as plain numbers in code (tooltip `sideOffset` 9 and 6, inline `style={{ ... }}` values) are not in brackets and not part of this pass. If the density mode should move those too, they need their own small pass.
- Radii with a pixel inside a token read (`rounded-[min(var(--radius-md),10px)]`, stock) stay under the radius rule, untouched.
- `--size-pill`, `--size-thumb` and `--size-beak` are all 22 today but separate jobs, so a density mode can move one without the others.

## Files

Scripts in screenshots/batch18 in this worktree (gitignored): shoot.mjs (every route, 1440 and 390, Day and Night), compare.mjs, pairs.mjs (the computed style check), count.mjs (the before and after count), diffimg.mjs. Shots in /tmp/w18 (base, base2, g-focus, g-rows, g-parts, g-frame, g-scale, final), outside the repo.

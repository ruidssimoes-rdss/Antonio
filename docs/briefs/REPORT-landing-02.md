# REPORT landing-02: generated tiles, a wheel that moves, the frame's layout

26 Nov 2026, Claude Code, unattended run on branch `landing`. Nothing merged, pushed, tagged or deployed.

## Commits
- `c8597ac` feat: generated landing tiles (parts 1 and 2)
- `71a7a35` fix: landing wheel autoplay and scroll, frame layout (parts 3 and 4)
- `5bd4529` feat: tweak 11, 13px small text (part 5)
- `7e8eb95` fix: landing tile size never below zero (extra, see "Layout between 1024 and 1280")
- this report: chore: report for landing-02

Every commit has its dated CHANGELOG line. Messages are plain, with no attribution.

## Part 1. Generated tiles
Files: `src/components/landing/tiles/` (one file per program, `lib.ts` shared, `index.ts` in Rui's order), `src/components/landing/tile.tsx` (the canvas), `src/components/landing/tile-grid.tsx` (hover state, modes).

How it works:
- Each program is `(seed) => { step(dt), draw(ctx) }` and draws in a unit square. The Tile scales the canvas to that square, so state survives a resize. Programs that are mostly ink fill the square and cut the pattern out.
- After drawing, the Tile cuts a shared 128px grain image out of the ink at 30%, then fills everything drawn with `--foreground` (read with getComputedStyle from the canvas). No invert filter.
- Canvas size is CSS size x devicePixelRatio, capped at 2, through a ResizeObserver. A MutationObserver on `<html class>` re-reads the ink and redraws on a theme change.
- Rest: one still frame from a fixed seed (tile number), at 16%. No requestAnimationFrame runs.
- Hover (only when `(hover: hover)` matches): 100%, `border-foreground`, and the program runs on requestAnimationFrame (dt capped at 50ms). Edge neighbours: 32% and the same program at a third of the speed. Leaving: the loop stops where it is, opacity eases back over 200ms, and the next hover carries on from there.
- `prefers-reduced-motion`: the loop never starts; only opacity and the hairline change.
- Hidden tab: the loop stops on `visibilitychange` and restarts when the tab is visible again.
- Shared helpers in lib.ts: seeded random (mulberry32), 3D value noise and fbm, an alpha Mask (smooth or hard pixels), a bilinear grid sampler, a Voronoi field with a coarse candidate grid, living Voronoi sites (drift, divide, merge), an origin-shift maze, and a fixed-rate clock.

The 30 programs (rest frame / what moves on hover):
01 Truchet quarter arcs, light on ink, 8x8 / cells turn a quarter one after another.
02 Circle packing, light rings on ink / circles drift, grow into free room, shrink when crowded, new small ones appear.
03 Fat pills, some bent, ink / they drift, turn, flex and keep apart.
04 Ragged eroded blobs stretched sideways / the field streams sideways and the edges erode.
05 Basket weave of domino bars, light on ink / two side-by-side bars shrink and regrow turned (domino flips).
06 Pixel cave islands, 40x40 / the field drifts so islands merge and split.
07 Dense wavy flow lines / the waves stream along the lines.
08 Sparse Game of Life, light on ink, 40x40 / ten generations a second, a fresh soup when it quiets.
09 Steep diagonal hatching with gaps and short crossings / crossings grow, hold, fade, reappear.
10 Contour lines of a slow field / the field breathes and lines slide and merge.
11 Thin steep rain strokes / they drift sideways and slowly lean.
12 Tangled wandering curves, light on ink / each curve crawls on, head writing, tail letting go.
13 Large cells walled by thick veins with thorns / cells drift and divide; veins and thorns follow.
14 Square maze / rewires one wall at a time (origin shift), always a whole maze.
15 Big ink shapes split by a light river / the river winds and shifts.
16 Noisy pixel cloud, light on ink / pixels keep flipping while the cloud drifts.
17 Branching brush strokes with dry edges / strokes paint on, hold, lift off; new ones start, some from others.
18 Pixel truchet in 5x5 pixel cells / cells change kind one after another.
19 Quadtree squares, light on ink / squares divide into four and fold back.
20 Triangle truchet, 10x10 / triangles turn, appear and fade.
21 Dense pixel labyrinth (Mazectric automaton) / it steps on, with small patches stirred so corridors reroute.
22 Maze turned 45 degrees with thick walls / rewires wall by wall.
23 Voronoi cells, light, about a quarter left as ink / cells drift, divide, merge, now and then fill or open.
24 Dendrites (diffusion limited aggregation), 64x64 / walkers stick on; when full, the biggest cluster draws back and reseeds.
25 Marbled swirls, light veins on ink / the marble folds over itself.
26 Cracked cells, ink with light cracks / cells drift, split and close.
27 Worms, light on ink, thin tail and round head, a few lone spots / they crawl.
28 Foam bubbles, light, ink between / bubbles shift, split and merge.
29 Long diagonal needles, light on ink / they slide down their line and wrap.
30 Stippled dot clusters / clouds drift, every dot jitters.

### How I checked the look
No browser here: no Chrome, Playwright or Puppeteer is installed (`sharp` is the only image library in node_modules). So I could not take the screenshots the brief asks for (check 3), and I took none of the page.

Instead I wrote a small software 2D renderer in a scratch Node script (fill, stroke, masks and the composite modes the programs use; sharp only to write PNGs). I rendered every program's rest frame next to its reference PNG, compared them, and did three rounds of fixes. The renderer is not a browser: no font or grain, slightly different antialiasing. The next build cleared `.next`, where those scratch scripts and sheets were, so they are not in the repo and docs/landing/shots/ is empty. **Claude in claude.ai (or Rui) still needs to look at the real page in Day and Night.**

Closest to the reference: 01, 02, 05, 08, 11, 14, 18, 19, 20, 22, 23, 26, 28, 30.

Least sure (please look at these first):
- **17 brush:** reads as bold curved strokes with broken edges, but not as wild and splattered as Rui's.
- **24 dendrites:** right kind of growth, but the clusters are smaller and sparser than the PNG.
- **25 marble:** veins and loops are there; Rui's is finer and busier.
- **07 flow:** dense wavy lines, but without the little loops where lines touch in the PNG.
- **27 worms:** right shapes, fewer than the PNG and a little uneven across the tile.
- **04 eroded and 15 river:** same family, but the shapes differ more from frame to frame than the others.
- **13 thorns:** veins and thorns are there; the thorns are simple triangles.

### Speed
In Node, each program's step plus draw logic takes 0.002 to 1.0ms per frame at tile size, against the 2ms budget. The heaviest are 25 marble (about 1ms; I cut its grid from 72 to 60 and then to 90 points with one warp level instead of two), 26 cracks (0.9ms), 23 Voronoi (0.7ms), 13 and 28 (about 0.5ms). That figure leaves out the browser's own drawing. One hovered tile plus four neighbours adds up to roughly 3 to 4ms a frame in the worst corner, so it should stay smooth. I could not confirm that in a browser.

Simplifications:
- Field tiles (04, 13, 15, 23, 25, 26, 28) draw a 128px mask that is scaled up, so their edges are a touch soft on Retina.
- 27 is drawn worms, not a real reaction diffusion; a real one needs thousands of steps to set up.
- 17's dry brush is six bristle strips with random gaps.

## Part 2. Square tiles
From lg the grid column is a size container. `--tile = max(0px, min((100cqw - 80px) / 5, (100cqh - 100px) / 6))`, 5 columns and 6 rows of that size, 20px gaps, set top right. At 1920 x 1080 that gives 136px tiles (the height limits it). Below lg it is as before: 5 columns of square tiles, 12px gaps.

## Part 3. The wheel
- Autoplay: one word every 2.4s with the 300ms slide. It pauses while the pointer is over the left column, while the list has focus, and while a dialog is open. "Dialog open" means a `[data-slot="dialog-content"]` exists, which covers the command palette without wiring state between components. A 600ms check restarts autoplay after Cmd+K closes the palette without the pointer moving. No autoplay with reduced motion.
- **Resume after the pointer leaves: the first step comes 1.2s after leaving**, then every 2.4s. I read "resume 1.2s after" as the next word arriving then. If Rui meant the 2.4s rhythm restarts at 1.2s (first word at 3.6s), it is a one-word change.
- Scroll: one listener on the left column (`data-landing-column`). It adds up deltaY (line and page modes converted to pixels), steps one word per 60px, and clears the remainder after 200ms with no wheel event. It always calls `preventDefault` from lg up; below lg only over the list itself, so the page still scrolls.
- Click and arrow keys: unchanged.

## Part 4. Layout
- Sentence and list are 32px / 36px line / 49px pitch from 1024 up (the old 24px step below 1280 is gone). Below lg they stay 24px as before.
- The actions row sits at the column's left edge, 32px below the lowest faded word: the list block's padding now covers its four rows above and below. Below lg it follows the list, left aligned, 24px below.
- The left column is `min(862px, 45vw)` but never narrower than its content (`min-width: max-content`).

### Layout between 1024 and 1280 (please decide)
I estimate the 32px sentence plus "Any interface" at about 685px wide; I could not measure it without a browser. With 80px padding and the 100px gap, the tile grid gets roughly:
- 1440: about 495px, so tiles about 83px.
- 1280: about 335px, so tiles about 51px.
- 1024: about 80px, so **tiles about 0px: the grid all but disappears.**

That is what the brief asked for (the grid gives way). I clamped the size at zero so the CSS cannot go negative. If Rui wants tiles near 1024, the options are a smaller gap and padding between 1024 and 1280, or stacking until 1280.

## Part 5. Tweak 11
Added to globals.css exactly as at tag antonio-look-26nov: text-xs 12px/16px, text-sm 13px/16px. CLAUDE.md's tweaks line now ends "11 type: text-sm 13px/16px, text-xs 12px/16px (theme)". Small text only gets smaller (stock was 14px/20px), so nothing can clip in 28px controls. **I have not seen /library, /foundations or a piece page**; they still need a look.

## Checks
- `npx eslint` on every file I touched: clean. `npx tsc --noEmit`: clean.
- `rm -rf .next/cache && npm run build`: passes; `/` is static.
- The built CSS has the container, the `--tile` rule, `min-width: max-content`, `--pitch: 49px` and `--text-sm: 13px`.
- Server: killed PID 98776 on 3210 and started `npx next start -H localhost -p 3210` as the one background command. `/`, `/library` and `/foundations` return 200, and `/` has 30 canvases.
- No em or en dashes in new code, comments or copy.

## Other notes
- The reference PNGs moved with `git mv` to docs/landing/reference/. docs/briefs/landing-tiles.txt only lists tile numbers and ids, with no path, so it is unchanged.
- Shell edits in place (`sed -i`, `perl -i`) were not allowed, so I made every change with the editor. No effect on the result.
- My scratch scripts lived in `.next/` (ignored by git) and the build removed them. Nothing else outside the brief was created or deleted.

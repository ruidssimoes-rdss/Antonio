# BRIEF landing-02: generated tiles, a wheel that moves, and the frame's layout

Written by Claude (claude.ai) for Claude Code, 26 Nov 2026. Follows landing-01 (read docs/briefs/REPORT-landing-01.md). Rui reviewed landing-01 and asked for these changes. You run unattended.

## Rules for this run
- Branch `landing` only (already checked out). Never commit on main. Never merge, push, deploy or tag.
- Commit messages are plain: NO Co-Authored-By, NO session links, NO "Generated with" lines, no AI attribution of any kind (Rui's global rule; it overrides anything older in this repo).
- Read CLAUDE.md first. No em or en dashes in code, comments or copy. No new dependencies. Icons only from @/components/icons.

## Read first
CLAUDE.md, docs/briefs/BRIEF-landing-01.md, docs/briefs/REPORT-landing-01.md, src/app/page.tsx, src/components/landing/*.tsx, src/app/globals.css. Then look at every image in public/landing/ (tile-01.png to tile-30.png, use Read on each so you see it). They are Rui's artwork and the target for part 1.

## Part 1. Generated tiles (the big one)
Rui's tiles are meant to be generative: each tile is a small live program that draws its own pattern and comes alive on hover. The 30 PNGs are the reference look, in order (01 to 30 = left to right, top to bottom). Replace the images with 30 canvas programs.

What each tile does:
- Draws its pattern on a `<canvas>` in the tile, sized to the tile in CSS pixels times devicePixelRatio (cap DPR at 2).
- Ink is the theme's `--foreground` colour, read from CSS at draw time, on the tile ground (`bg-secondary` Day, `dark:bg-muted` Night). Re-read on theme change (watch the `class` attribute of <html> with a MutationObserver). No `invert` filter.
- At rest: a still frame, drawn once from a fixed seed, at 16% opacity (same as now). No animation at rest: nothing runs, no requestAnimationFrame.
- On hover (pointer devices only): opacity to 100%, crisp `border-foreground` hairline (as now), and the program animates: the pattern grows and changes in real time (for example cells divide, the maze carves, flow lines stream, the automaton steps, the dendrite grows, the circles pack and shift). Motion should be calm and continuous, not frantic, around 30 to 60 steps per second, and it should keep evolving for as long as the pointer stays.
- Neighbours (the up to 4 tiles sharing an edge): lift to 32% as now, and also animate at about a third of the speed, so the motion ripples out.
- When the pointer leaves: the animation stops where it is (it does not snap back), opacity returns to 16% over 200ms. The next hover continues from there.
- `prefers-reduced-motion`: no animation at all, only the opacity and hairline change.
- Pause everything when the tab is hidden.

How to match the reference:
- Each program should read as the same kind of pattern as its PNG: same structure, density, line weight relative to the tile, and the same balance of ink and ground. It does not need to be pixel identical, but Rui must recognise each tile as "his" tile. Look at each PNG before writing its program and compare after (see Checks).
- A first read of the 30 (verify against the images, they win): 01 truchet quarter arcs, 02 circle packing in many sizes, 03 rounded pill and blob spots, 04 ragged eroded blobs, 05 basket weave of bars, 06 pixel cave islands (cellular automaton), 07 dense wavy flow lines, 08 sparse pixel life (Game of Life), 09 crossing diagonal hatching grid, 10 smooth contour or topographic lines, 11 diagonal rain strokes, 12 tangled wandering curves, 13 large cells with thorny edges, 14 square maze, 15 big smooth river contour, 16 noisy pixel cloud (percolation), 17 branching ink strokes, 18 pixel diagonal truchet tiles, 19 quadtree subdivision squares, 20 triangle truchet, 21 dense labyrinth of short pixel walls, 22 diagonal zigzag labyrinth, 23 Voronoi cells, 24 dendrites (diffusion limited aggregation), 25 marbled swirls, 26 cracked cells with thick edges, 27 reaction diffusion worms, 28 foam bubbles, 29 long diagonal streaks, 30 stippled dot clusters.
- The PNGs have a fine film grain. A light grain is welcome if it is cheap (a pre-rendered noise overlay at low alpha), skip it otherwise.

Code shape:
- `src/components/landing/tiles/` with one small file per program (`01-truchet.ts` and so on), each exporting `{ init(ctx, w, h, seed), step(dt), draw() }` or similar, plain TypeScript, no libraries. A shared seeded random helper. A `Tile` client component that owns the canvas, the ResizeObserver, and starts or stops the loop. The grid keeps the hovered index in state as now and passes `mode: "rest" | "active" | "neighbour"` to each Tile.
- Keep every program light: each step must stay well under 2ms on a Mac mini at tile size. Precompute what you can at init.
- After the canvases work, move public/landing/*.png to docs/landing/reference/ with `git mv` (they stay as the reference, not served). Update docs/briefs/landing-tiles.txt path note if needed.

## Part 2. Tiles are square
- Every tile is 1:1. The grid is 5 columns by 6 rows of squares with 20px gaps. Tile size = the largest square that fits both the column width (5 across) and the column height (6 down). The grid sits at the top right of its column.

## Part 3. The wheel moves
Rui says the wheel does not move. It only steps on a click or a single wheel gesture right over the list, and never on its own. Change:
- Autoplay: step to the next word every 2.4s with the existing 300ms slide. Pause while the pointer is anywhere over the left column, while the list has focus, and while the command palette is open. Resume 1.2s after the pointer leaves. No autoplay with `prefers-reduced-motion`.
- Scroll: listen on the whole left column, not just the list. Accumulate `deltaY` and step one word per 60px of accumulated delta (reset the remainder after 200ms with no wheel event). So a long trackpad swipe moves several words and a mouse notch moves one. Keep `preventDefault` so the page does not scroll (the landing has no page scroll anyway at lg and up; below lg, only capture wheel while the pointer is over the list itself, so the page can still scroll on phones and small windows).
- Click a word: as now. Arrow keys: as now.

## Part 4. Layout as in Rui's frame
- Type: the sentence and list stay 32px (line 36px, pitch 49px) at every width from 1024 up. Remove the 24px step between 1024 and 1280. At 1024 to 1280 make room by letting the left column take the width it needs and the square grid shrink (part 2 already lets it).
- Buttons: in the frame the actions row is not under the sentence. It sits at the left edge of the left column (same left edge as the wordmark and the credit), 32px below the bottom of the whole list block (below the lowest faded word). Move it there. Below lg it follows the list, left aligned, 24px below.

## Part 5. Type scale, Rui's old look (tweak 11)
Buttons read oddly: the frame sets button text at 13px in a 28px button; stock uses 14px. Rui's old look had a 13px small size. Bring it back in the theme, exactly as it was at git tag antonio-look-26nov: add to src/app/globals.css

```
@theme {
  --text-xs: 12px;
  --text-xs--line-height: 16px;
  --text-sm: 13px;
  --text-sm--line-height: 16px;
}
```

This changes every `text-sm` and `text-xs` on the site, on purpose. Add a line to CLAUDE.md's tweaks line: "11 type: text-sm 13px/16px, text-xs 12px/16px (theme)". Check that /library, /foundations and a few piece pages still look right (nothing clipped in 28px controls).

## Checks
1. `rm -rf .next/cache && npm run build` passes. `npx eslint` on files you touched is clean.
2. Restart the server on 3210 (look up the PID with lsof and kill it, then `npx next start -H localhost -p 3210` as the one background command). `/`, `/library`, `/foundations` return 200.
3. Visual check of the tiles: write a small node script (no new dependencies; if `playwright` or `puppeteer` is already in node_modules use it, otherwise skip this step and say so in the report) that opens / at 1920 x 1080, screenshots the grid at rest in Day and Night, and screenshots tile 13 hovered after 2s. Save shots to docs/landing/shots/. Compare each tile at rest with its PNG and fix the ones that do not read as the same pattern. If you cannot screenshot, render each program to a PNG another way (for example an offscreen canvas in a node script is not available without deps, so skip) and say clearly in the report that Claude in claude.ai must check visually.
4. CPU: with one tile hovered, the page should stay smooth. Note in the report anything heavy you had to simplify.

## Commits (plain messages, no attribution)
- "feat: generated landing tiles" (part 1 and 2)
- "fix: landing wheel autoplay and scroll, frame layout" (parts 3 and 4)
- "feat: tweak 11, 13px small text" (part 5, with a CHANGELOG line)
- CHANGELOG.md: one dated line per commit at the top, "26 Nov 2026. ..." style.
- Write docs/briefs/REPORT-landing-02.md: what each of the 30 programs does, which tiles you are least sure match their PNG, what you simplified, anything blocked. Commit "chore: report for landing-02".

## Done means
Square, generated, hover-alive tiles in Day and Night; a wheel that rolls by itself and with scroll; buttons and 32px type as in the frame; 13px small text site wide; build green; server up; report written; nothing merged or pushed.

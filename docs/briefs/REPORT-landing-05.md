# REPORT landing-05: one generated mountain panel replaces the tile grid

27 Nov 2026, Claude Code, unattended run on branch `landing`. Nothing merged, pushed, tagged or deployed.

## Commits
- `ddb1458` feat: generated mountain panel on the landing
- `8f86eda` chore: remove landing tiles
- this report: chore: report for landing-05

Each has its dated CHANGELOG line. Plain messages, no attribution.

## What changed
- **src/components/landing/mountain-panel.tsx** (new). The prototype's drawing code ported line for line: same noise (mulberry rng, hash, value noise, fbm, ridged), the four layers with the same numbers, the same shading, snow, haze, mist, light swing (sin of t/11000, eased at 0.04), pointer steering (times 1.8, eases back on leave), quantised widths, column pitch 3.2px, row step 2px. Nothing in the look was changed.
- Seed 21779, fixed. The noise table and the two seed values (peak, lean) are built once when the file loads. No seed buttons, no number label, no hash in the URL.
- Day ink is `--foreground` (#353535), full width. Night is read from the `dark` class on `<html>`: ink #8e8e8d, every line times 0.62. A MutationObserver on the class redraws on theme change.
- Motion about 30 frames a second, stops while the tab is hidden and restarts when it is back. With `prefers-reduced-motion` it draws once, with no loop and no pointer steering.
- Panel: `rounded-xl border border-border bg-secondary dark:bg-card` (#efefee Day, #1f1f1e Night, the prototype's panel colours). From xl it fills the right column (`flex-1`, stretched to the row height). Below 1280px it sits where the grid was, full width, `h-[70vh] min-h-[420px]`. The canvas runs at devicePixelRatio capped at 2. A ResizeObserver resizes it, and the cached field is rebuilt only when the CSS size changes. The canvas has `role="img"` and `aria-label="A mountain range drawn in vertical lines"`.
- **src/app/page.tsx**: `TileGrid` swapped for `MountainPanel`, comments updated.
- Removed with `git rm`: src/components/landing/tiles (30 programs, index, lib), tile-grid.tsx, tile.tsx, docs/landing/reference (30 PNGs), docs/landing/shots/all-30-04.png and redo-03.png. Kept: docs/landing/shots/pieces-frame.png and docs/landing/mountains-prototype.html. The tiles used no npm package and no CSS in globals.css, so there was nothing else to remove.

## Checks
- `rm -rf .next/cache && npm run build`: passes, `/` is static.
- `npx eslint src/app/page.tsx src/components/landing/mountain-panel.tsx`: clean. No em or en dashes in the touched files.
- Server: killed PID 10081 on 3210, then started `npx next start -H localhost -p 3210` as the one background command. `/` returns 200 and the HTML has the panel's aria-label.
- Speed: the same build and draw code, timed in Node at a 900 x 920 panel against a do-nothing canvas. Build (once per size): 16.5ms. One frame: median 1.16ms, worst 4.52ms over 60 frames (the worst is the first frames, before the code warms up). That is about 6,500 fillRect calls a frame. The browser's own cost for those fillRects comes on top and I could not measure it: there is no browser here (no Chrome installed, no browser tool in this session). It should still fit under 8ms, but that needs a check on the Mac mini.

## Least sure (look at these first)
- **Not seen in a browser.** The look, the motion and Night all need a look on the real page. The drawing is the prototype's, so it should match what you approved.
- **Real frame time.** See Speed above. If it runs over 8ms, the fix is to batch each frame into one path and fill once, with no change to the look.
- **Ink read.** Day ink comes from the canvas's computed colour (`text-foreground`). Night uses `dark:text-[#8e8e8d]` because no theme token holds #8e8e8d as a text colour (it only exists as `--field-focus`).
- **Tool limits.** `git reset` was not allowed, so the feat commit was made with explicit paths, which keeps the tile deletions for the second commit as planned.

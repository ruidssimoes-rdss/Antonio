# BRIEF landing-05: one generated mountain panel replaces the tile grid

Written by Claude (claude.ai) for Claude Code, 27 Nov 2026. You run unattended.

## Rules
- Branch `landing` only (checked out). Never commit on main or other branches, never merge, push, deploy or tag.
- Plain commit messages, no AI attribution of any kind. No new dependencies. No em or en dashes. Read CLAUDE.md.

## What and why
Rui dropped the 30 tiles (too many look alike). The right side of the landing becomes ONE tall panel: a mountain range generated in the browser and drawn only with vertical lines (thick in shadow, thin in light, gaps for snow), with slow fluid motion. Claude built and Rui approved a working prototype: docs/landing/mountains-prototype.html. Read it fully. Port its drawing code exactly (same noise, layers, numbers, shading, snow, mist, light swing, pointer steering, quantised widths, column pitch 3.2px, row step 2px). Do not "improve" the look: Rui picked this exact output.

## Locked choices
- Seed 21779, always (no random seed, no New range, no Previous, no number label on the site). The range must look the same on every visit.
- Day: ink #353535 (`--foreground`), lines at full width as in the prototype.
- Night: ink #8e8e8d, every line width times 0.62, as in the prototype. Read Night from the site's theme (next-themes sets the `dark` class on <html>); redraw when the theme changes (MutationObserver on the class).
- Motion: the light swings slowly (period as in the prototype), mist drifts, the pointer over the panel steers the light and eases back on leave. About 30 frames a second. Pause when the tab is hidden. `prefers-reduced-motion`: draw once, no animation, no pointer steering.

## Panel
- Replaces the tile grid in the right column, same place: fills the column's height and width, `rounded-xl` (12px), `border border-border`, ground `bg-secondary` in Day and `dark:bg-card` in Night (use whatever reads as the prototype's panel colours: Day #efefee, Night #1f1f1e). Canvas inside at devicePixelRatio (cap 2), redraw on resize (ResizeObserver; rebuild the cached field only when the size changes).
- The drawing must fill whatever shape the panel has: the prototype samples in normalised 0..1 coordinates, so keep that; it adapts to any aspect.
- `role="img"` with `aria-label="A mountain range drawn in vertical lines"`.
- Below 1280px (stacked layout): the panel sits where the grid was, full width, height about 70vh (min 420px).

## Clean up
- Delete the tile grid and the 30 tile programs: `git rm -r src/components/landing/tiles` and the grid component, plus docs/landing/reference/ and docs/landing/shots/all-30-04.png, redo-03.png (git history keeps them). Keep docs/landing/shots/pieces-frame.png and docs/landing/mountains-prototype.html.
- Remove anything the tiles needed that nothing else uses.

## Checks
- `rm -rf .next/cache && npm run build` green; eslint clean on touched files.
- Restart the server on 3210 (find the PID with lsof, kill it, then `npx next start -H localhost -p 3210` as the one background command); / returns 200.
- Performance: one frame of drawing must stay under 8ms at a 900 x 920 panel on the Mac mini; cache everything that does not change per frame (the prototype already caches normals, layer, base and snow per cell).
- CHANGELOG line. Commits: "feat: generated mountain panel on the landing", "chore: remove landing tiles", "chore: report for landing-05" with docs/briefs/REPORT-landing-05.md.

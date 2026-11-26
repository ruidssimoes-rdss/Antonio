# BRIEF landing-04: replace 9 tiles with brand new patterns

Written by Claude (claude.ai) for Claude Code, 26 Nov 2026. You run unattended.

## Rules
- Branch `landing` only. Never commit on main, never merge, push, deploy or tag.
- Plain commit messages, no AI attribution of any kind. No new dependencies. No em or en dashes. Read CLAUDE.md.

## What Rui meant
In landing-03 we redid tiles 02, 03, 09, 11, 12, 17, 19, 27, 29 to look more like Rui's reference PNGs. That was a misread: Rui wanted those 9 binned and replaced with brand new designs. Do not look at their reference PNGs; they are retired. Keep the other 21 tiles exactly as they are (do not touch their files).

## The 9 new tiles
Each one a new generative pattern, different from every one of the 21 kept tiles (look at the kept tiles in docs/landing/reference/ and in src/components/landing/tiles/ so you do not repeat a family: no truchet, maze, voronoi, cells, blobs, contour lines, dendrites, life, quadtree, triangles, marble, stipple or flow lines). Same visual language as the kept tiles: one ink on the tile ground, crisp, flat, about the same ink density, with the same light film grain if the others use it. Slot them in the same grid positions:
- 02: interference rings: two or three sets of concentric circles whose centres drift, making moire. Hover: centres drift.
- 03: halftone field: a grid of dots whose size follows a smooth noise field. Hover: the field flows.
- 09: Hilbert curve: a space filling curve as a thick line at depth 4 or 5. Hover: the curve draws itself along its path and redraws.
- 11: harmonograph: one long decaying Lissajous line, thin. Hover: frequencies and phase drift slowly.
- 12: circuit board: orthogonal traces with 45 degree corners and round pads (wave function collapse or a simple grid walker). Hover: traces grow.
- 17: ripple dunes: wavy parallel bands like wind ripples in sand, thick and thin. Hover: the bands creep.
- 19: radial burst: rays from an off centre point with varied lengths and widths. Hover: rays pulse in and out.
- 27: stacked arcs: rows of half circles nested like fish scales or rainbow arcs. Hover: arcs shift phase row by row.
- 29: Delaunay mesh: a triangulated net of points with thin edges and a few filled triangles. Hover: points wander, the mesh re triangulates.
- Each keeps the existing tile behaviour (still at rest, calm continuous change on hover, neighbours at a third of the speed, stop where it is on leave, reduced motion respected) and each step stays under 2ms.

## Checks and output
- Render a contact sheet of all 30 tiles at rest in grid order (5 x 6) with the 9 new ones marked by a thin outline, save docs/landing/shots/all-30-04.png and commit it. Use the renderer from landing-02 or 03.
- `rm -rf .next/cache && npm run build` green, eslint clean on touched files. Restart the server on 3210 (look up the PID with lsof, kill it, then `npx next start -H localhost -p 3210` as the one background command); / returns 200.
- CHANGELOG line. Commit "feat: nine new landing tiles". Report docs/briefs/REPORT-landing-04.md, commit "chore: report for landing-04".

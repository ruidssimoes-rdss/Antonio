# REPORT landing-04: nine new landing tiles

26 Nov 2026, Claude Code, unattended run on branch `landing`. Nothing merged, pushed, tagged or deployed.

## Commits
- `5433eba` feat: nine new landing tiles
- this report: chore: report for landing-04

Each has its dated CHANGELOG line. Plain messages, no attribution.

## Contact sheet
**docs/landing/shots/all-30-04.png**: all 30 tiles at rest in grid order, 5 across and 6 down. The 9 new ones have a thin red outline.

## What changed
The 9 retired tiles are gone and their files were renamed to the new patterns (git shows them as delete plus add): 02-interference, 03-halftone, 09-hilbert, 11-harmonograph, 12-circuit, 17-dunes, 19-burst, 27-arcs, 29-delaunay. `tiles/index.ts` points at them in the same grid positions. I did not touch the files of the other 21 tiles, tile.tsx or the grid. I did not look at the retired reference PNGs.

- **02 interference rings.** Three sets of concentric rings on the same pitch, with centres placed well apart so the rings cross at many angles and make moire. Hover: each centre drifts on its own slow loop.
- **03 halftone field.** A dot grid turned 45 degrees. Each dot's size follows a smooth noise field, from specks up to dots that merge into solid ink. Hover: the field flows across the grid.
- **09 Hilbert curve.** Depth 4 (16 by 16), a thick line with square corners. Hover: the curve wipes away from its start, then draws itself again along its path and holds for a moment when whole. At rest it is whole.
- **11 harmonograph.** One long thin line (0.003 of the tile) from two damped pendulums per axis. The main pair circles and the second pair folds the circles into loops, decaying toward the centre. Hover: frequencies and phases drift slowly. The main pair stays locked together so the figure keeps circling. Without that lock it flattened into a thin ellipse within a minute.
- **12 circuit board.** Grid walker: traces move in 8 directions, mostly straight, turn only by 45 degrees, never cross, and have a round pad (a ring) at each end. Hover: about once a second the oldest trace pulls back into its first pad, and a new trace grows out across the free space.
- **17 ripple dunes.** About 30 wavy bands, some thick and some thin, that swell and pinch along their length. Neighbours share one broad wave, so they stay parallel. Hover: the bands creep across and the swells shift.
- **19 radial burst.** 132 wedge rays from a point off centre (lower left), from hairlines to broad beams, short and long, with a small clear eye. Hover: each ray pulses in and out at its own pace.
- **27 stacked arcs.** Rows of half circles, each row shifted half an arch, every arch a nest of 4 rainbow arcs. Hover: the arcs widen out from each centre and thin out at the rim, so nothing jumps. Each row runs a step behind the one above, so the shift travels down the tile.
- **29 Delaunay mesh.** About 46 points with dots, thin edges and a few filled small triangles. Hover: the points wander, close neighbours push apart so they don't bunch up, and the mesh is triangulated again every frame. A triangle's fill belongs to its three points, so a fill stays put while that triangle lasts.

All of them keep the existing tile behaviour, which lives in tile.tsx and was not changed: a still frame at rest, continuous on hover, neighbours at a third of the speed, stops where it is on leave, and nothing moves with reduced motion. They draw in the same single ink and get the same film grain as the rest.

## How I checked
- The landing-03 renderer was in /tmp and is gone, and this session cannot reach /tmp, so I wrote a new one. Like the old one, it records the canvas calls as SVG and renders them with sharp. It lives in `screenshots/render/` (gitignored, not committed). Like before, it shows shapes, density and line weight, but no grain and no browser antialiasing.
- I rendered the 9 at rest and after 10, 20, 40 and 60 seconds of hover to check they stay on pattern. That caught three things, all fixed: the harmonograph flattening, mesh points bunching, and a big empty hole in the halftone.
- Speed: step plus draw logic, timed in Node against a do-nothing canvas over 1,200 frames. Averages run from 0.003 to 0.32ms, and the worst single frame is 0.37ms (11 harmonograph, 5,000 points a frame). That is well under 2ms. The browser's own drawing comes on top and I could not measure it. The heaviest to draw should be 03 (about 900 dots) and 02 (about 120 rings).

## Least sure (look at these first)
- **11 harmonograph.** It is the lightest tile on the sheet. The brief asked for a thin line, so it reads much paler than its bold neighbours. If it should match their weight, the line can be thicker or the figure bigger.
- **02 interference.** With three sets the moire is strong and busy, more mesh than ripple. Two sets would be calmer.
- **19 burst.** Lighter than most kept tiles on the right side, where only the long rays reach.
- **Ink density in general.** 09, 12 and 27 sit close to the kept tiles. 11, 19 and 29 are lighter.
- **Not seen in a browser.** There is still no browser here, so grain, opacity and the hover motion on the real page need a look.

## Checks
- `npx eslint` on all 10 touched tile files: clean. `npx tsc --noEmit`: clean. No em or en dashes in the new files.
- `rm -rf .next/cache && npm run build`: passes, `/` is static.
- Server: killed PID 6686 on 3210, then started `npx next start -H localhost -p 3210` as the one background command. `/` returns 200 with 30 canvases.

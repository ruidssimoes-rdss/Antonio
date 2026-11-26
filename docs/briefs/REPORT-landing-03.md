# REPORT landing-03: 9 tiles redone, quieter Night, stack below 1280

26 Nov 2026, Claude Code, unattended run on branch `landing`. Nothing merged, pushed, tagged or deployed.

## Commits
- `14eb23e` fix: redo landing tiles 02 03 09 11 12 17 19 27 29
- `e367a51` fix: quieter Night tiles, landing stacks below 1280
- this report: chore: report for landing-03

Every commit has its dated CHANGELOG line. Messages are plain, with no attribution.

## Part 1. The 9 tiles
**Side by side sheet: docs/landing/shots/redo-03.png** (Rui's PNG on the left, ours on the right, in order 02, 03, 09, 11, 12, 17, 19, 27, 29).

How I compared: the scratch renderer from landing-02 was gone, so I wrote a new one (it records the canvas calls as SVG and renders them with sharp, the only image library installed). It shows shapes, density and line weight faithfully but has no grain and no browser antialiasing. I did four rounds on the still frames, then ran every tile through 10 and 30 seconds of hover to check it stays on pattern while alive. That second check caught five tiles drifting off pattern (02, 03, 12, 27, 29), which I fixed. The scripts stayed in /tmp, outside the repo.

Per tile, what changed:
- **02 circles.** Rebuilt the packing in three sizes: big circles first (radius 0.11 to 0.2), a few middle ones, then hundreds of small ones in the gaps. Rings are now an eighth of the radius, so the big ones are heavy. Alive: circles drift and push each other apart. A small circle that gets squeezed shrinks away and grows back in a free gap. Before, the whole pack shrank over time.
- **03 pills.** Packed by the real distance between pills, not centre to centre: long ones first, then short ones to fill holes. Pills are fatter (0.125) and closer, and about 40% of them are gently bent. Alive: they drift and turn, and push apart when they get too close, so they no longer overlap or crowd off the tile.
- **09 hatching.** Rebuilt: steep main lines on a fixed pitch with a few breaks. A second, nearly flat set of lines on a regular row pitch is drawn cell by cell where a slow noise field is high, so it forms patches like Rui's. Star strokes cross some intersections the other way. Alive: the field moves, so patches and stars spread, shrink and travel.
- **11 rain.** 64 strokes instead of 46, a little thicker (0.0095 instead of 0.008), with more variety in lean so neighbours meet and part. One in five stops short inside the tile.
- **12 tangle.** Nine lines instead of seven, a little thicker, wide meanders with an occasional sharp kink, running off the edges. It no longer curls into small loops (the 30 second check showed the old version turning into rings).
- **17 brush.** Rebuilt. One heavy strand (0.15 to 0.2 wide) with torn edges, deep bites, short spikes and splashes. Ten thin whipping arcs, some branching from others, sweep across the tile. Alive: as before, strands paint on, hold, lift off from the tail, and new ones start.
- **19 quadtree.** Same program, new balance. Always a 4 by 4 grid; about half of those squares divide, and small squares tend to keep dividing into fine specks, most of which stay ink. Big squares are light 55% of the time. Gaps scale with the square (4%, at least 0.0028), so the outlines read the same at every size.
- **27 worms.** Rebuilt. 36 worms laid along a slow flow field, evenly spaced, tapering at both ends, about a third with a round head, plus some lone ovals. Alive: they slither in place (a slow wave runs down each body) and the ovals turn. Crawling made them clump into knots within 30 seconds, so I dropped it.
- **29 streaks.** Rebuilt as wedges: wide at one end just past the top or bottom edge, drawn out to a sharp point inside the tile, widths from hairline to broad. Alive: they drift sideways and each one slowly reaches further and draws back. The old sliding made the flat wide ends show inside the tile.

Speed: each tile's step plus draw logic, measured in Node against a do-nothing canvas over 1,200 frames, averages 0.003 to 0.12ms, worst frame 0.67ms (19). The browser's own drawing comes on top and I could not measure it. 02 strokes about 270 arcs a frame, which is the heaviest to draw.

Hover is unchanged: still frame at rest, continuous on hover, neighbours at a third, stops where it is on leave. 27's wave eases in over the first two seconds so the first hover does not jump.

### Least sure (look at these first)
- **17 brush.** Still the furthest from Rui's. His has big soft splashed shapes and dry-brush texture; ours is torn strokes with spikes. It is wild now, but reads more "thorny" than "splashed".
- **03 pills.** Closer, but Rui's is a little denser, with pills more evenly the same length.
- **19 quadtree.** The balance changes a lot from seed to seed. This seed has a large light block top centre; Rui's has more ink in the middle.
- **12 tangle.** Right family, but the lines spread more evenly than Rui's, which bunch at the top and leave the bottom right emptier.
- All of them: I saw no browser render, only my SVG renderer. Grain and opacity on the real page still need a look.

## Part 2. Quieter Night
Night rest is 10% (was 16%), Night neighbours 22% (was 32%), hover 100%. Day is unchanged (16% / 32% / 100%). One technical catch: in this project the `dark:` variant carries more CSS weight than the hover state. A plain `dark:opacity-10` would have overridden the hover too, so the hovered tile would have stayed at 10% in Night. The Night near and self values are therefore set explicitly. I checked in the built CSS that all three Night rules are there.

## Part 3. Stack below 1280
- From xl (1280) up, the side by side frame is exactly as before; only its breakpoint moved from lg to xl.
- Below xl the page stacks: wordmark, sentence and list (32px from 640 up), actions, the tile grid at full width (5 columns, square tiles, 12px gaps), then the credit. The left column steps aside (`display: contents`) so its pieces join the page's stack, and the credit moves after the tiles with `order`. Nothing is duplicated in the markup.
- Sentence wrapping: when the sentence and the list do not fit on one line, the list wraps below the sentence. A small observer in the rolling list notices the wrap and gives the list its own room for the four faded rows above and below, as on a phone, so the faded words never sit on top of the sentence.
- Wheel: below 1280 only the list itself catches the wheel, so the page scrolls normally over the tiles.
- Removed the `max(0px, ...)` clamp from landing-02. From 1280 up the tile size cannot go below zero (about 51px at 1280).
- Below 640: the phone layout is the same as before (24px, list below the sentence, its faded rows as margin). The only change is that the credit now comes after the tiles instead of before them. That follows the stacking order in the brief; say if the phone should keep the credit above the tiles.

**Not seen in a browser.** No browser is available here (no Chrome, Playwright or Puppeteer), so I have not seen the stacked layout at 1024 or 768, the wrap at about 700 to 800px wide, or the phone. Please check those three widths first.

## Checks
- `npx eslint` on every touched file: clean. `npx tsc --noEmit`: clean.
- `rm -rf .next/cache && npm run build`: passes, `/` is static.
- The built CSS has `.contents`, the xl rules, the `--tile` rule without the clamp, `sm:flex-wrap`, the wrapped margin and padding rules, and the Night opacity rules.
- Server: killed PID 4841 on 3210, started `npx next start -H localhost -p 3210` as the one background command. `/` returns 200 with 30 canvases.
- No em or en dashes in new code, comments or copy.

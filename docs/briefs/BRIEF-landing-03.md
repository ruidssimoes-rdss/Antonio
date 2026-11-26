# BRIEF landing-03: redo 9 tiles, quieter Night, stack below 1280

Written by Claude (claude.ai) for Claude Code, 26 Nov 2026. Follows landing-02 (read docs/briefs/REPORT-landing-02.md). You run unattended.

## Rules
- Branch `landing` only. Never commit on main, never merge, push, deploy or tag.
- Plain commit messages: no Co-Authored-By, no session links, no AI attribution of any kind.
- No new dependencies. No em or en dashes. Read CLAUDE.md first.

## Rui's verdict on the 30 tiles (numbered left to right, top to bottom)
- Keep exactly as they are, do not touch: 04, 06, 08, 13, 15, 16, 21, 23, 26, 28, 30.
- Fine, leave alone: 01, 05, 07, 10, 14, 18, 20, 22, 24, 25.
- Redo: 02, 03, 09, 11, 12, 17, 19, 27, 29.

## Part 1. Redo the 9 tiles
For each of 02, 03, 09, 11, 12, 17, 19, 27, 29: open its reference docs/landing/reference/tile-NN.png with Read and look hard at it, then rewrite its program in src/components/landing/tiles/ so the still frame reads as the same pattern. Match structure first (shape types, how they are arranged), then density and scale relative to the tile, then line weight, then the balance of ink and ground. Rui judged the current ones as clearly not his, so small tweaks are not enough; rebuild where needed. What Claude saw (verify against the PNGs, they win):
- 02: the reference has big circles with heavy rings packed tight, with smaller circles filling the gaps; ours reads as thin outlines on a flat ground.
- 03: the reference is a dense field of rounded pills and capsules of mixed length and direction; ours is too sparse and too uniform.
- 09: the reference is a regular diagonal hatching grid with two crossing directions and small star crossings; ours is scattered strokes.
- 11: the reference is dense, fine, parallel diagonal rain lines of varied length; ours is too sparse and too thin.
- 12: the reference is a tangle of many fine wandering lines filling the tile; ours has a few loose loops.
- 17: the reference is wild, branching ink strands and splashes crossing the tile; ours is three calm leaf shapes.
- 19: the reference is a quadtree with outlined cells, big blocks and areas of very fine subdivision; ours has the right idea but wrong balance, check scale and outline.
- 27: the reference is dense reaction diffusion worms, labyrinthine, covering the tile; ours is a few scattered commas.
- 29: the reference is long diagonal streaks and wedges, sharp and dense; ours is too soft and sparse.
- Keep the hover behaviour the same as the other tiles (still frame at rest, calm continuous evolution on hover, neighbours at a third of the speed, stop where it is on leave), and keep each step under 2ms.
- Use your throwaway renderer from landing-02 (or a new one) to compare each redone tile side by side with its PNG, at least two rounds. Save the final side by side sheet for the 9 tiles as docs/landing/shots/redo-03.png and commit it so Claude can show Rui. If you cannot render it, say so.

## Part 2. Quieter Night
In Night the tiles at rest read heavier than in Day (light ink on #2b2b2b at 16%). Lower the Night rest opacity so Night looks as quiet as Day (try 10%; neighbours in Night about 22%). Hover stays 100%. Day is unchanged.

## Part 3. Stack below 1280
Below 1280px (`xl`), stack the page: wordmark, the sentence and list (32px, as in the frame, sentence wraps above the list if it does not fit), actions, then the square tile grid at full width, 5 columns, then the credit. From 1280 up, the side by side frame layout stays exactly as now. Remove the tile size clamp workaround from landing-02 if it is no longer needed. Below 640px keep the current phone layout but make sure it still works.

## Checks
- `rm -rf .next/cache && npm run build` green; eslint clean on touched files.
- Restart the server on 3210 (look up the PID with lsof and kill it, then `npx next start -H localhost -p 3210` as the one background command); / returns 200.
- CHANGELOG line per commit.

## Commits (plain)
- "fix: redo landing tiles 02 03 09 11 12 17 19 27 29"
- "fix: quieter Night tiles, landing stacks below 1280"
- Report docs/briefs/REPORT-landing-03.md (what changed per tile, what you are least sure of), commit "chore: report for landing-03".

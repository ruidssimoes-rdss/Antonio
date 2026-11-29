# Batch 22: the landing becomes Tre Cime (Rui's pick, 29 Nov)

## Goal
The landing page becomes one full screen picture: the Tre Cime di Lavaredo drawn with today's mountain engine (continuous vertical lines, width is shade, snow is where a line stops), sky left empty so the page shows through, with a small card, a clock, the theme toggle and the wordmark around it. Rui approved a working prototype; build it so it looks and moves the same, made only from António pieces and tokens.

## How this runs
One headless session on branch `batch-22`, made off `batch-21`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w22. Use port 3330 and a production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3320. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3330` must pass at the end (build once first). Props are added, never renamed or removed. No new dependencies. Icons from iconmcp only.

## The reference (read all of it first)
In /Volumes/Rui-Storage/Projects/Antonio/screenshots/landing-tc:
- `tre-cime-proto.html`: the approved prototype. Its script is the behaviour to match: field loading, the draw loop, the light swing, the pointer light and torch, the mist, Day and Night. Open it in Playwright at 1440 by 900 and 1920 by 1080 and keep shots as the target.
- `tre-cime-surface.png` (601 by 511: R = darkness from the photo, G and B = surface normal x and y mapped 0..255 to -1..1) and `tre-cime-flags.png` (0 sky, 128 rock, 255 snow). One pixel per line cell: column pitch 3.2, row step 2, on a 1920 by 1020 canvas.
- `engine.py`, `render3.py`, `prep.py`: how the field was made from the photo. Keep them as the source: copy them, the two PNGs and the prototype to `docs/landing/` in the repo with a short README (what each is, how to regenerate, that Python is only needed to regenerate, never to build).
- Photo: Unsplash XECAQbYFb5I, Unsplash licence (free for commercial use, no credit required). Record that in docs/landing/README.md only. Nothing on the site names it (Batch 19's rule: no outside names on the surface).

## Part 1. The field piece
Replace `src/components/landing/mountain-panel.tsx` with a full screen field (keep the export name if anything imports it, or rename and update every import; say which):
- Assets in `public/landing/` (the two PNGs). Load once, decode with an offscreen canvas into typed arrays, as the prototype does. Normals amplified by 2.2 and renormalised at load, as the prototype does.
- Draw exactly the prototype's maths: Q widths [0, 0.14, 0.3, 0.48, 0.66, 0.84], tone = 0.55 x darkness x 1.15 + 0.45 x 0.62 x (1.3 - 0.95 x lambert), mist band near 0.8 of the height, torch radius 170 in canvas px, light eased 0.08, torch eased 0.12, glow eased 0.08, run length fillRect per column.
- Canvas covers the window like the prototype (scaled to cover, anchored bottom centre) so the summit of the tallest tower stays at the centre of the screen at every window shape. Pointer maths maps through that cover scale.
- Ink and ground from tokens, never hex: Day ink `--foreground`, Night ink `--antonio-600`, Night lines at 0.62 width (as today). Ground is the page `--background`; the sky draws nothing.
- Keep what today's panel does: about 30 frames a second, paused when the tab is hidden, Day and Night redraw at once on the theme class change, ResizeObserver, pointer light, light swings by itself when the pointer leaves. Reduced motion: one still frame, no torch, no mist drift, no light swing.
- Wordmark clearance: lines thin to nothing under "António UI" plus 24px round it (a soft edge, 32px), so the wordmark never sits on lines. Same under the card is not needed: the card is opaque.
- role="img" and an aria-label: "The Tre Cime, three rock towers, drawn in vertical lines".

## Part 2. The page around it
Built only from António pieces and tokens. No hand made buttons, inputs or cards.
- Top left: the clock, time over date ("20:06:49" / "Sun, 29 Nov, 2026"), in the site's mono token at the small text size, muted foreground. Updates every second. `aria-hidden` (it is decoration).
- Top right: the site's existing theme toggle component, as in the header today.
- Bottom left: a `Card` (default look), 340 wide, 40 in from the left and bottom. Inside: a title in the Text piece, the body in muted foreground, then a `Button` (default) "Explore library" to /library and a `Button` (outline) "Search" with the iconmcp search icon and a `Kbd` "⌘K" that opens the existing landing search palette. Copy, word for word:
  - Title: "A calm UI kit for careful software."
  - Body: "{count} pieces, the foundations under them and the motion between them. This page is built with them." where {count} comes from the registry's piece count, not typed.
- Bottom right: "António UI" in the type scale's display step that matches the prototype (about 20), 40 in from the right and bottom.
- What goes: the old split layout, the word drum on the landing, the rounded right panel, the footer credit line. Keep the drum piece itself in the Library; only the landing stops using it. If the drum is used nowhere else, say so in the report and leave it.
- Header: the landing shows no site header bar (the clock and toggle replace it). Every other page keeps its header.

## Part 3. Phone and small windows
Below 768: the field still covers the screen with the summit centred; the card goes full width with 16 margins at the bottom; the clock and toggle stay top; the wordmark moves above the card, right aligned. All tap targets 44. Between 768 and 1024: the desktop layout, card 320 wide. Check 390 by 844, 768 by 1024, 1440 by 900, 1920 by 1080, Day and Night.

## Part 4. Check against the prototype
Shoot the built landing and the prototype at 1440 by 900 and 1920 by 1080, Day and Night, light held at the same value (add a dev only query `?light=0.3` that freezes the light and turns off mist, used only for this check). The field must match the prototype's field within antialiasing noise; list any difference and why. Also shoot a pointer sweep (five positions) in both themes to show the light and torch working.

## Do NOT
- No change to any piece's look or API. No push, merge or remote. No outside names on the surface. No new dependencies.

## Checks
check:merge clean. Every route 200 in Day and Night, no console errors. The landing's visual baseline is refreshed (it changes on purpose); list it. Lighthouse performance on the landing at 1440: report the score and the main thread time of the draw loop per frame (target under 8ms on the Mini).

## Report
docs/briefs/REPORT-batch22.md: each part, the shots, the prototype comparison, performance, what was removed from the old landing. CHANGELOG lines dated the day of the run. Marks: New for the landing. When done, leave a production server of this branch running on port 3330.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3330 > /tmp/w22-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3330/ answers (give up after 5 minutes and say so in the report), then stop.

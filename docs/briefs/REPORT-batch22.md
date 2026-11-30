# Batch 22 report: the landing becomes the mountain field

Branch `batch-22` in /Volumes/Rui-Storage/Projects/Antonio-w22, port 3330. Run on 30 Nov 2026 on the Mac mini (Mac16,10, M4).

## Checks

- `npm run check:merge -- 3330` on a cleared `.next`: lint and rules (307 files) clean, build clean, type check clean, blocks visual check: 88 shots match their baselines, "all clean", exit code 0.
- Every route in Day and Night: 282 routes and 9 unknown addresses, 582 page loads. One load timed out in the scan (`/library/number-field/preview`, Day) while an npm install was running beside it; loaded again on its own it answers 200 in Day and Night with no console errors. Everything else 200 (the unknown addresses 404 with the not found page), no console errors. List: screenshots/batch22/routes-scan.txt.
- Landing at 390, 768, 1440 and 1920, Day and Night: no console errors.
- Landing visual baseline: there is none to refresh. The visual check (tests/blocks) only shoots blocks and App Shell; the landing has never had a baseline. The Part 4 shots below are the landing's reference. Say if you want the landing added to the check (it would need the light held, so the development only hold would have to work in the production build too).
- A production server of this branch is running on port 3330.

## Part 1. The field piece

- `src/components/landing/mountain-panel.tsx` is gone. In its place `src/components/landing/mountain-field.tsx` exports `MountainField` (renamed; the only import was `src/app/page.tsx`, updated).
- The two PNGs are in `public/landing/` (355 KB for the surface, 9 KB for the flags; the surface is most of the landing's weight, and Lighthouse still scores it 95). Loaded once per visit, decoded with an offscreen canvas into typed arrays, normals amplified by 2.2 and renormalised, as the prototype does.
- The maths is the prototype's, line for line: Q widths, tone = 0.55 x darkness x 1.15 + 0.45 x 0.62 x (1.3 - 0.95 x lambert), mist band at 0.8 of the height on the prototype's own noise, torch radius 170, light eased 0.08, torch 0.12, glow 0.08, run length fillRect per column. Two speed-ups that do not change the picture: the torch is skipped for columns more than 4 radii from the pointer (its effect there is under 0.0001 of a tone, a fifth of a percent of one width step), and the mist bell is worked out once per row.
- The canvas is 1920 by 1020 and covers the window scaled to cover, anchored at the bottom centre, like the prototype. The summit sits on the window's centre line at every shape. Vertically it sits where the prototype puts it: 36% from the top at 390 by 844, 768 by 1024, 1440 by 900 and 1920 by 1080. Pointer maths goes through the same cover scale.
- Ink and ground from tokens: Day ink `--foreground`, Night ink `--antonio-600`, Night lines at 0.62 width. The canvas clears to nothing, so the sky and the gaps are the page's `--background`.
- Kept from the old panel: about 30 frames a second, paused while the tab is hidden, an instant redraw when the theme class changes, ResizeObserver, pointer light, the light swings by itself once the pointer leaves the window (and when a finger lifts). Reduced motion: one still frame with the light straight on, mist still but not drifting, no torch, no listeners.
- Wordmark clearance: lines thin to nothing within 24px of "António UI", then come back over 32px on a smooth curve. Works at every size (the phone's wordmark sits higher, the clear patch follows it).
- `role="img"`, aria-label "The Tre Cime, three rock towers, drawn in vertical lines".
- `docs/landing/`: the prototype, both PNGs, `prep.py`, `render3.py`, `engine.py` and a README (what each is, how to make the PNGs again, Python only for that, the photo's licence). The step that packs `engine.field()` into the two PNGs was not among the scripts, so I wrote it as `export.py` and checked it: it rebuilds both PNGs byte for byte. `prep.py` still names the folder it first ran in; the README says to point it at the photo. The photo itself is not copied.

## Part 2. The page around it

- Top left: the clock (`src/components/landing/clock.tsx`), time over date, Geist Mono at 12, muted, every second, `aria-hidden`. Empty in the built HTML and filled once the browser runs, so a cached page never shows a stale time. Date built by hand ("Mon, 30 Nov, 2026"), not by the browser's locale, so it reads the same everywhere.
- Top right: the site's Theme Toggle, the same component as in the header.
- Bottom left: a Card (default look), 340 wide, 40 in. Title in Text, body in Text (muted), Explore library (default Button, to /library) and Search (outline Button, iconmcp search icon, Kbd "⌘K", the existing landing palette; Cmd K still opens it). The count is 110, read from registry.json's `registry:ui` items at build time.
- Bottom right: "António UI", 40 in.
- No header bar on the landing (it already hid itself on "/").
- Props added, none renamed or removed: `className` on Theme Toggle and on the landing's Search Palette. No piece's look or API changed.

Calls I made that you may want to change:
1. Card title: Text's strong look at 16 (`text-base`), the prototype's size. Text has no 16 step of its own; its strong look is 13.
2. Wordmark: 20px (`text-xl`) at weight 500 with the display step's letter spacing. The display steps are 32 and 40, so none is "about 20"; 20 is the type scale step that matches the prototype.
3. Card default look: its content sits 10px further in on the left than the right (the default look lines content up with the title pill). Without a pill the text starts 26 in and wraps 16 from the right edge. Plain look would make both 16. Not visible as wrong in the shots, but it is there.
4. Buttons are the site's 28 on desktop (the prototype's were 32), 44 on the phone.
5. "Explore library" as the brief wrote it (the prototype had a capital L).
6. The ⌘K hint shows on the phone too.

## Part 3. Phone and small windows

- Below 768: the field still covers with the summit centred; the card full width, 16 in at the sides and bottom; the wordmark above it, right aligned; clock and toggle at the top, 16 in. Tap targets: toggle 44 by 44, Explore library 112 by 44, Search 125 by 44 (measured).
- 768 to 1024: the desktop layout, card 320 wide. From 1024: 340.
- Shots, Day and Night: screenshots/batch22/landing-390-*, landing-768-*, landing-1440-*, landing-1920-*.

## Part 4. Against the prototype

- `?light=0.3` holds the light at 0.3 and turns off the mist. It works only under `next dev` (`process.env.NODE_ENV === "development"`), so the built site ignores it. For this check the 3330 server ran `next dev`; the prototype was held the same way from the test script (light 0.3, mist off). Overlays hidden on both, Playwright at device scale 1.
- The two use different colours (the prototype's own greys against the site's tokens), so the script compares how much ink each pixel carries, not its colour.
- Result at 1440 by 900 and 1920 by 1080, Day and Night: outside the wordmark's clear patch the largest difference anywhere is 0.012 (Day) and 0.02 (Night) of a pixel's ink, from colour rounding. No pixel differs by more than a tenth. The first pass flagged 536 to 911 pixels per shot; every one of them was the development server's own badge in the bottom left corner, not the field.
- The one difference on purpose: the wordmark's clear patch, where the prototype has lines and the site has none.
- Pointer sweep, five positions across the window, Day and Night, production build: screenshots/batch22/sweep-day-1..5.png and sweep-night-1..5.png. The light follows the pointer across the towers and the torch thins the lines round it.
- Files: proto-*.png and site-*.png (with overlays), field-proto-*.png and field-site-*.png (field only), diff-*.png (grey: how far apart; red tint: the wordmark patch), compare.txt, compare.mjs.

## Performance

- Lighthouse 12, performance, desktop preset at 1440 by 900, production build: **95**. FCP 0.5s, LCP 1.3s, total blocking time 0ms, CLS 0, speed index 1.4s. Lighthouse was installed in a temporary folder outside the project and deleted after; the project has no new dependency.
- Draw loop, main thread time per frame, timed in every animation frame at 1440 by 900 on the M4 Mac mini: light swinging with mist, median 2.8ms (Day) and 3.1ms (Night), worst 3.5ms; pointer moving with the torch on, median 3.2ms and 2.9ms, 95th percentile 4.0ms, worst 6.3ms. Under the 8ms target. screenshots/batch22/perf.txt.

## What left the old landing

- The split layout and its `--field` width, the hero block and its sizing.
- The word drum on the landing. The drum piece stays: the Motion page still uses it (`src/app/motion/stages.tsx`), and its rules allowlist entry still applies.
- The rounded right panel and its noise range engine (`mountain-panel.tsx`). The earlier prototype for it stays in docs/landing.
- The footer credit line, and the fixed "António" wordmark top left.
- The landing's own ground (`bg-accent`, Night antonio 990); the ground is now `--background`.

## Marks and changelog

- `src/lib/marks.ts`: New for the landing (page "", which is "/"). Nothing on the site lists the landing, so no mark appears anywhere. It shows only if the landing is added to a list (Cmd K's Pages, for example). Your call.
- CHANGELOG.md: three lines dated 30 Nov 2026.

## Commits

1. feat: Batch 22 Parts 1 to 4. Parts 1 to 3 share `page.tsx`, so they landed together rather than one commit each.
2. chore: marks, changelog and this report.

## Shots

screenshots/batch22 in this worktree (gitignored), with the scripts that made them: look.mjs, compare.mjs, sweep.mjs, scan.mjs.

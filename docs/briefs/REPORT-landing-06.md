# REPORT landing-06: the landing's padding and alignment as superlogical.com

27 Nov 2026, Claude Code, unattended run on branch `landing`. Nothing merged, pushed, tagged or deployed. superlogical.com was not visited.

## Commits
- `6fa44ae` fix: landing layout as superlogical.com
- this report: chore: report for landing-06

Each has its dated CHANGELOG line. Plain messages, no attribution.

## What changed
- **src/app/page.tsx**
  - `main` holds `--field: clamp(30vw, calc(100vw - 4rem - 47.6rem - 4rem), 40vw)` and the ground colour. It is a flex column so the content's margins do not collapse out of it.
  - The content column (`data-landing-column`): `my-8 px-6 pr-[calc(10px+1.5rem)]`, `sm:my-10 sm:px-10 sm:pr-[calc(80px+2.5rem)]`, `lg:my-12 lg:px-16 lg:pr-[calc(var(--field)+4rem)]`. Flex column, no gap, no max width.
  - A 24px header row (`h-6`) at the top of the column holds the wordmark, which is `fixed top-8 left-6 sm:top-10 sm:left-10 lg:top-12 lg:left-16`, z-10. Line height changed from 28px to 24px so it sits exactly at 48px; size, weight and tracking unchanged.
  - The hero block: `mt-44 mb-16` (11rem, 4rem) by default, then the md and lg rules from the brief, written as Tailwind arbitrary properties (`--hero-half-height`, `--hero-lift`, margin-top and margin-bottom with max and calc). I checked the compiled CSS: each rule comes out exactly as in the brief.
  - Actions straight after the hero, left aligned. Credit after them with `mt-10`.
  - The xl grid and column code (stacking, `contents`, `order-last`, `xl:self-end`, `min(862px,45vw)`) is gone.
- **src/components/landing/mountain-panel.tsx**: the panel is `fixed top-3 right-3 z-20 h-[calc(100dvh-24px)] overflow-hidden`, width `10px`, `sm:w-20`, `lg:w-[calc(var(--field)-24px)]`, corners `rounded-[14px]`, `sm:rounded-l-[8px]`, `lg:rounded-l-[14px]`. Border and ground colours as before. The drawing is untouched; the ResizeObserver redraws it at the new sizes. Pointer steering is skipped when the panel is 80px wide or less.
- **src/components/landing/rolling-list.tsx**: two layout changes, nothing else.
  - Side by side, the block no longer pads itself by four rows above and below (`sm:py-[calc(var(--pitch)*4)]` removed). The faded rows now overflow the block, so the hero's top is the active line, which is what the margins assume. When wrapped (and on phones) the list keeps its four row margins, so faded words never sit on the sentence.
  - The wheel rule used the 1280px breakpoint ("from xl the whole column listens"). It now reads: while the page fits the window, the whole column takes the wheel; once the page scrolls, only the list does, so the page can still scroll. At 1920 x 1080 that is the same as before.

## Expected positions (CSS px, x and y from the viewport's top left, page not scrolled)
Text widths are estimates: I could not read the Inter font files here (the woff2 decoder needs Brotli, which is not installed), so I sized the sentence at about 490px at 32px and the longest word at about 200px.

### 1920 x 1080
- --field = 768px.
- Wordmark: x 64, y 48, height 24 (about 85 wide).
- Active line: sentence at x 64, y 540, height 36. Active word follows on the same line at about x 560.
- Actions: x 64, y 900, height 28. (The brief's 906 assumes Superlogical's 42px line; ours is 36px: 540 + 36 + 324 = 900.)
- Credit: y 968. Page height 1032, so no scroll.
- Panel: x 1164, y 12, width 744, height 1056.

### 1024 x 768
- --field = 307.2px (the 30vw floor). Content width 588.8px.
- Wordmark: x 64, y 48.
- Hero top: y 352 (half 384, lift 32, margin-top 280, margin-bottom 200).
- The sentence plus the longest word (about 700px) does not fit in 588.8px, so the list wraps below the sentence and keeps its four row margins: sentence at x 64, y 352; active line at x 64, y 584 (352 + 36 + 196).
- Actions: x 64, y 1016. Credit y 1084. The page scrolls about 380px.
- If the line does fit after all: active line x 64, y 352 (sentence), actions y 588.
- Panel: x 728.8, y 12, width 283.2, height 744.

### 375 x 812
- Wordmark: x 24, y 32.
- Hero top: y 232 (56 + 11rem). The sentence wraps to two 28px lines (232 to 288), the list sits 148px below it: active line x 24, y 436, height 28.
- Actions: x 24, y 676 (436 + 28 + 148 + 64). Credit y 744. Page height 792, no scroll.
- Panel: x 353, y 12, width 10, height 788.

## Checks
- `rm -rf .next/cache && npm run build`: passes, `/` is static.
- `npx eslint src/app/page.tsx src/components/landing/`: clean. No em or en dashes in the touched files.
- Server: killed PID 12760 on 3210, then started `npx next start -H localhost -p 3210` as the one background command. `/` returns 200 and the served HTML has the fixed panel classes.

## Least sure (look at these first)
- **1024 x 768 wraps.** At 1024 the content column is 588.8px, too narrow for the sentence and the longest word side by side at 32px. The list's own wrapped behaviour (four faded rows of margin above and below) then pushes the active line to about y 584 and the actions to about y 1016, so the page scrolls a lot at that size, and the active line is not at mid height. The brief says to keep that behaviour, so I did. If you want 1024 to match Superlogical, a product call is needed: for example drop the list's bottom margin when wrapped at sm and up (the hero's margin-bottom already clears the faded rows there), or let the faded rows above sit over the margin instead of the sentence.
- **640 to 1023px wraps too**, for the same reason, with the same tall hero.
- **Not seen in a browser.** No browser here. All positions above are computed from the CSS.
- **Wheel rule.** The 1280px breakpoint is gone from the list too; see above. Say if you would rather the column never take the wheel.
- **Tool limits.** Text widths could not be measured (no Brotli for the woff2 fonts).

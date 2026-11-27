# BRIEF landing-06: the landing's padding and alignment, exactly as superlogical.com

Written by Claude (claude.ai) for Claude Code, 27 Nov 2026. You run unattended.

## Rules
- Branch `landing` only (checked out). Never commit on other branches, never merge, push, deploy or tag.
- Plain commit messages, no AI attribution of any kind. No new dependencies. No em or en dashes. Read CLAUDE.md.
- Change only layout, spacing and alignment of the landing (src/app/page.tsx and src/components/landing/*). Keep its content, type sizes, colours, the rolling list behaviour, the palette, and the mountain panel's drawing exactly as they are.

## Why
Rui wants the landing's padding and alignment to match superlogical.com's homepage exactly. Claude measured that page live (1920 x 1080, 1024 x 768, 375 x 812) and read its CSS. Reproduce these rules; do not visit the site.

## The rules (Superlogical's, in Tailwind 4 terms)
1. Field width variable on :root (landing only, for example on the landing's wrapper):
   `--field: clamp(30vw, calc(100vw - 4rem - 47.6rem - 4rem), 40vw)`.
2. The mountain panel:
   - `position: fixed; top: 12px; right: 12px; height: calc(100dvh - 24px); overflow: hidden; z-index 20`.
   - Width: below 640px `10px`; 640px to 1023px `80px`; 1024px and up `calc(var(--field) - 24px)`.
   - Corners `14px` (rounded-[14px]); between 640px and 1023px the left corners are `8px`, right corners 14px; from 1024px all 14px.
   - It does not scroll with the page. The canvas inside fills it and redraws on resize as now (a 10px or 80px strip just shows a sliver of the range, that is intended).
   - It keeps its border and ground colours as now. Pointer steering only works where the panel is wider than 80px.
3. The content wrapper (everything left of the panel):
   - Below 640px: `my-8 px-6 pr-[calc(10px+1.5rem)]`.
   - 640px to 1023px: `my-10 px-10 pr-[calc(80px+2.5rem)]`.
   - 1024px and up: `my-12 px-16 pr-[calc(var(--field)+4rem)]`.
   - Flex column. No max width.
4. The wordmark "António": `position: fixed`, `top-8 left-6`, `sm:top-10 sm:left-10`, `lg:top-12 lg:left-16`. Height 24px line box (line-height 24px), so it sits exactly 48px from the top and 64px from the left at desktop. Keep its type (24px, weight 500, letter-spacing -0.03em); if the 28px line height moves it off the 48px top, set line-height to 24px.
5. The hero (the sentence plus the rolling list):
   - Starts at the content's left edge (64px at desktop), NOT pushed right: the sentence "A system built for cohesion with" begins at x = 64 and the active word follows it on the same line; the faded words above and below line up with the active word as now.
   - Vertical position: the active line sits at the vertical middle of the viewport. Use Superlogical's margins on the hero block (it uses a 42px line; ours is 36px, keep ours):
     - default: `margin-top: 11rem; margin-bottom: 4rem`;
     - from 768px: `--hero-half-height: max(21.25rem, 50svh); --hero-lift: max(0px, calc(25.5rem - var(--hero-half-height))); margin-top: max(0px, calc(var(--hero-half-height) - 3.75rem - var(--hero-lift))); margin-bottom: max(calc(1rem + var(--hero-lift)), calc(var(--hero-half-height) - 13.75rem + var(--hero-lift)))`;
     - from 1024px: same but `--hero-lift: max(0px, calc(26rem - var(--hero-half-height)))`, margin-top uses `- 4.5rem`, margin-bottom uses `- 13.5rem`.
     - The 4.5rem accounts for Superlogical's 48px top margin plus its 24px header; our wordmark is fixed like theirs, so the content wrapper also gets a 24px tall empty header row at its top (h-6) to match.
   - At 1920 x 1080 check: the active line's top is at about y 540 and its left at x 64.
6. The actions row ("Browse components", "Search") takes the place of Superlogical's beta card: directly after the hero block (the hero's margin-bottom gives the space), left aligned at x 64. At 1920 x 1080 its top should land at about y 906.
7. The credit line "Built by Rui Simoes with the António library." comes after the actions, 40px below them (Superlogical's next section uses my-10). The page may scroll a little if needed; the wordmark and the panel stay fixed.
8. Phones (below 640px): same rules, so the sentence wraps (keep the list's own phone behaviour so faded words never sit on the sentence), and the panel is the 10px strip on the right.
- Remove the old 1280px stacking breakpoint and any grid or column code it replaced; these rules cover all widths.

## Checks
- `rm -rf .next/cache && npm run build` green; eslint clean on touched files.
- Restart the server on 3210 (find the PID with lsof, kill it, then `npx next start -H localhost -p 3210` as the one background command); / returns 200.
- In the report, list the positions you expect at 1920 x 1080, 1024 x 768 and 375 x 812 for: wordmark, active line, actions, panel (x, y, width, height). Claude will measure them in a browser.
- CHANGELOG line. Commits: "fix: landing layout as superlogical.com", "chore: report for landing-06" with docs/briefs/REPORT-landing-06.md.

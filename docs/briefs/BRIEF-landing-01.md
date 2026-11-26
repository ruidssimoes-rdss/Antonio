# BRIEF landing-01: António's landing page at /

Written by Claude (claude.ai) for Claude Code, 26 Nov 2026. Rui approved the design in Figma. Build it once, check it, report. You run unattended.

## Read first
- CLAUDE.md (rules), CHANGELOG.md (top 5 lines), src/app/globals.css (tokens), src/app/layout.tsx, src/components/site-header.tsx, src/app/library/pieces.tsx, src/components/ui/command.tsx, src/components/ui/button.tsx, src/components/icons.tsx.
- Design source: Figma file rzkWTaWcxJmWIywmV7HFb7, node 473:20981, frame "Landing · Calmed Grid (António PM)", 1920 x 1080. You do not need Figma: every value you need is in this brief, and the 30 tile images are already in public/landing/.

## Branch and state
- Work on branch `landing` (already checked out, tiles already committed). Never commit on main. Never merge, push, deploy or tag.

## What exists already
- public/landing/tile-01.png to tile-30.png: Rui's artwork, 400 x 400, black ink on white, already rotated to how Figma shows them. Order 01 to 30 is left to right, top to bottom. Use them exactly: never redraw, recolour the files, crop differently, reorder or replace them.
- src/app/page.tsx currently redirects to /library. The landing replaces it.
- The root layout renders SiteHeader on every page. The landing has no top bar.

## Layout (Day, 1920 x 1080 reference)
- Full viewport: `min-h-dvh`, page background `bg-accent` (#f5f5f4 Day). In Night use `bg-sidebar` (#191918) so tiles read. Padding 80px, two columns, gap 100px, both columns full height.
- Left column, 862px wide at 1920 (let it shrink with the viewport: `w-[min(862px,45vw)]` or similar), flex column, `justify-between`:
  1. Top: wordmark "António", Inter 500, 24px, line-height 28px, letter-spacing -0.03em, `text-foreground`. Plain text, not a link.
  2. Middle: the editorial block (below), then 32px gap, then the actions row.
  3. Bottom: "Built by Rui Simoes with the António library." 12px, line-height 16px, `text-muted-foreground`.
- Right column: the tile grid, `flex-1`, 5 columns x 6 rows, 20px gaps, fills the column height. Each cell stretches to its grid cell (tiles are not square: about 144 x 137 at 1920).

## Editorial block: the rolling list
- One sentence: "A system built for cohesion with" followed by the active word, both 32px Inter 400, line-height 36px, letter-spacing -0.02em. The sentence is `text-foreground`; the active word is `text-foreground` too (Figma used an off-system near-black; use the token).
- The words sit in a vertical list directly after the sentence (the list's left edge starts right after "with" plus one space). The active word sits on the sentence's line. Four words show above and four below, row pitch 49px (36px line plus 13px).
- Word order, cycling: Command menu, Buttons, Day & Night, Forms, Data display, Any space, Selection, Any interface. With "Command menu" active, above it read (top to bottom) Data display, Any space, Selection, Any interface, and below it Buttons, Day & Night, Forms, Data display. That matches the frame: the list wraps around.
- Fade by distance from the active word, all `text-muted-foreground` with opacity: 1 away 90%, 2 away 75%, 3 away 50%, 4 away 25%. Nothing further is shown.
- The sentence and list block sits right-aligned in the left column's middle area, the way the frame has it (sentence starts about 255px from the column's left at 1920). Matching the frame visually matters more than exact numbers.
- Interaction: click a word to make it active; mouse wheel or trackpad scroll over the block steps one word per notch (throttle so one gesture is one step, about 150ms); when the block has keyboard focus, ArrowUp and ArrowDown step. The list slides to the new word with a 300ms ease-out transform, and opacities follow. With `prefers-reduced-motion`, no slide, just swap. No autoplay.
- Accessibility: the block is one focusable region (`tabIndex={0}`, `role="listbox"`, `aria-label="What António covers"`, each word `role="option"` with `aria-selected`). Wheel over the block must not scroll the page.
- Words are not links.

## Actions row
- 6px gap. Two stock António buttons, default size (28px):
  - "Browse components": `Button` default variant, links to /library (use the Button's `render` prop with next/link, as other pages in the repo do; check how site-header or library does links on Buttons).
  - "Search": `Button` variant `outline` with `SearchIcon` from @/components/icons before the label. Opens the command palette.

## Command palette (Search and Cmd+K / Ctrl+K)
- Stock `CommandDialog` from @/components/ui/command, nothing custom. Input placeholder "Search pieces". Groups: "Pages" (Foundations to /foundations, Library to /library) and "Pieces" (every piece in src/app/library/pieces.tsx, by its name, to /library/<slug>; read the file to find the exported list or the slug field). Selecting an item closes the dialog and navigates with next/navigation's router.
- Cmd+K (Mac) and Ctrl+K open it from anywhere on the landing. Escape closes. Only on the landing.

## Tiles
- Each tile: `relative overflow-hidden rounded-md` (6px), hairline `border` with `border-border`, tile ground `bg-secondary` (#efefee Day) and in Night `dark:bg-muted` (#2b2b2b).
- The image fills it with object-cover, using next/image (`fill`, `sizes` about 10vw, alt ""; the grid is decorative, wrap it in `aria-hidden`). Rest opacity 16%. In Night add `dark:invert` so the ink turns light.
- Hover only, pointer devices only (`@media (hover: hover)`):
  - Hovered tile: image opacity 100%, border `border-foreground` (a crisp hairline, same 1px width).
  - Its immediate neighbours (the up to 4 tiles sharing an edge: left, right, above, below) lift to 32% opacity.
  - Everything else stays 16%. Transition opacity and border-color 200ms ease-out.
  - No labels, pills, popovers, tooltips, scale, shadow or movement.
- Implement the neighbour lift with React state for the hovered index (row = i div 5, col = i mod 5), in one small client component.

## Night
- Everything uses theme tokens, so Night comes from the theme. Check that it reads well: page #191918, tiles #2b2b2b with light ink at 16%, text from the tokens.

## Smaller screens
- Between 1024px and 1280px: same layout, 5 columns, tiles shrink with the column.
- Below 1024px (`lg`): stack. Left column content first (wordmark, editorial block, actions, credit), full width, padding 24px; then the grid below at 5 columns with square tiles (`aspect-square`), 12px gaps. The sentence and list scale down to 24px (line-height 28px, pitch 37px) and the sentence wraps above the list if it does not fit.

## Top bar
- The landing shows no SiteHeader. Every other page keeps it exactly as now. Pick the smallest clean way (for example, move SiteHeader into a route group layout for the other pages, or a small client check of the pathname in SiteHeader). Explain your choice in the report.

## Files
- src/app/page.tsx (server component, metadata title "António" via the root default) renders the landing.
- New client pieces in src/app/landing/ or src/components/landing/ (your call, keep it to two or three files: rolling list, tile grid, command palette with the shortcut).
- No new dependencies. No new shadcn pieces. Icons only from @/components/icons.
- No em or en dashes anywhere in code, comments or copy.

## Steps
1. Read the files above.
2. Build it.
3. `npm run lint` if a lint script exists, then `rm -rf .next/cache && npm run build`. Fix every error.
4. Restart the server: `kill $(lsof -ti tcp:3210 -sTCP:LISTEN)`, then `nohup npx next start -H localhost -p 3210 > /tmp/antonio-3210.log 2>&1 &`, wait 8 seconds, `curl -s -o /dev/null -w "%{http_code}" http://localhost:3210/` must be 200. Also check /library and /foundations still return 200 and still have the top bar (grep the HTML for the site header's wordmark link).
5. Add one dated line at the top of CHANGELOG.md: "26 Nov 2026. Landing at /: rolling list, 30 tiles from Rui's artwork with hover lift, Search and Cmd+K palette. Top bar hidden on the landing only."
6. Commit on `landing`, staging files by name: "Landing: rolling list, tile grid, command palette" with the two attribution lines below.
7. Write docs/briefs/REPORT-landing-01.md: what you built, files changed, the top bar choice, anything you could not match and why, anything you were unsure of. Commit it: "chore: report for landing-01".

Commit attribution lines (end every commit message with them):
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01XU1aMDCjnBCdrLQrwbcjfp

## Done means
- / shows the landing, Day and Night, no top bar; /library and /foundations unchanged.
- Build passes, server up on 3210.
- Two commits on `landing`, report written. Nothing merged or pushed.

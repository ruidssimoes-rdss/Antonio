# REPORT landing-01: António's landing page at /

26 Nov 2026, Claude Code, unattended run on branch `landing`.

## What I built
- `/` is the landing. Left column: wordmark "António" (24px, 500, -0.03em), the rolling list with the actions row 32px below it, and the credit line at the bottom. Right column: the 5 x 6 tile grid, 20px gaps, filling the column height.
- Page ground `bg-accent` in Day, `bg-sidebar` in Night. Padding 80px, column gap 100px, left column `min(862px, 45vw)`.
- Rolling list: "A system built for cohesion with" plus the active word on the same line, four words above and four below at 90, 75, 50 and 25% of `text-muted-foreground`, the active word `text-foreground`. Order and wrap as the brief lists (with Command menu active: Data display, Any space, Selection, Any interface above; Buttons, Day & Night, Forms, Data display below). Click a word, wheel or trackpad over the block, or ArrowUp and ArrowDown when focused. 300ms ease-out slide, opacities and colour follow; `prefers-reduced-motion` turns the transition off so it just swaps. One focusable listbox, `aria-label="What António covers"`, options with `aria-selected`, `aria-activedescendant` on the active one. Wheel over the block does not scroll the page (non-passive listener with preventDefault). No autoplay.
- Actions row, 6px gap: "Browse components" (default Button rendered as next/link to /library, `nativeButton={false}` as the Empty demo and Pagination do) and "Search" (outline Button with `SearchIcon`).
- Command palette: stock `CommandDialog` with `Command`, input placeholder "Search pieces", groups Pages (Foundations, Library) and Pieces (every piece in `pieces.tsx`, name to /library/slug). Selecting closes the dialog and navigates with `useRouter`. Cmd+K and Ctrl+K toggle it; Escape closes (stock Dialog). The shortcut lives in the landing's component, so it only exists on the landing.
- Tiles: `rounded-md`, hairline `border-border`, `bg-secondary` / `dark:bg-muted`, next/image `fill` + `object-cover`, `sizes` 10vw on lg and 20vw below, alt "", whole grid `aria-hidden`. Rest 16%, `dark:invert`. Hover (only when `(hover: hover)` matches): hovered tile 100% and `border-foreground`, its edge neighbours 32%, the rest 16%, 200ms ease-out on opacity and border colour. Hovered index in React state, row i div 5, col i mod 5. No scale, shadow, labels or movement.
- Below lg: stacked, 24px padding, grid at 5 columns with square tiles and 12px gaps.

## Files
- `src/app/page.tsx`: was the redirect to /library, now the landing (server component; title "António" from the root default). Passes only slug and name of each piece to the palette, so the piece demos stay out of the landing's client bundle.
- `src/components/landing/rolling-list.tsx` (new, client)
- `src/components/landing/tile-grid.tsx` (new, client)
- `src/components/landing/search-palette.tsx` (new, client): Search button, palette and the shortcut.
- `src/components/site-header.tsx`: returns nothing when the path is `/`.
- `CHANGELOG.md`: the dated line.

## Top bar choice
A pathname check in SiteHeader: `if (pathname === "/") return null`. Two lines in one file. SiteHeader was already a client component using `usePathname`, and `usePathname` works during server rendering, so the landing's HTML never contains the bar (no flash). The route-group option would have meant moving the foundations and library folders into a group and adding a layout: more files moved for the same result. Checked: `/` HTML has no `<header>`; `/library` and `/foundations` HTML both still have the header and its "António" link to `/`.

## Checks
- `npx eslint` on every file I touched: clean.
- `npm run lint` on the whole repo: 2 errors, both already there and not mine, in stock shadcn files (`src/components/ui/carousel.tsx:98` and `src/hooks/use-mobile.ts:14`, rule `react-hooks/set-state-in-effect`). I left them alone because fixing them means editing stock pieces outside this brief.
- `rm -rf .next/cache && npm run build`: passes, `/` prerenders as static.
- Built CSS has the new classes (`opacity-16`, `opacity-32`, the `data-lift` variants, the `--pitch` calcs).
- Server restarted on 3210: `/` 200, `/library` 200, `/foundations` 200, an optimised tile through `/_next/image` 200.
- No em or en dashes in the new code or copy.

## Could not match, or changed on purpose
- **Type size between 1024 and 1280.** At 32px the sentence plus "Any interface" is about 630px wide, but the left column is only 460 to 576px wide at those widths, so the list would run into the grid. I use 24px (28px line, 37px pitch) below 1280 and the full 32px (36px line, 49px pitch) from 1280 up. Layout is otherwise the same between 1024 and 1280. If Rui prefers 32px there, the left column has to get wider below 1280.
- **Sentence wrapping below lg.** The brief says the sentence wraps above the list "if it does not fit". The four rows above the active word would sit on top of a wrapped sentence, so instead: below 640px the sentence always sits on its own line and the list goes under it with room for its four rows above and below; from 640px up the sentence and list share a line (they fit at 24px).
- **Actions row position.** The brief puts the actions 32px under the editorial block but does not say where they start horizontally. They start at the sentence's left edge (the whole block is right-aligned in the column). The four faded rows below the active word sit to the right of the buttons, so nothing overlaps.
- **Wheel throttle.** One step fires per gesture: a step happens only after 150ms with no wheel events. Trackpad swipes and their momentum give one step; slow mouse wheel notches give one step each. A fast continuous spin of a mouse wheel also gives one step, not several.
- **Duplicate word.** With eight words and four each side, the word four away shows above and below (as in the frame). Both copies are options in the listbox, so a screen reader hears that word twice.
- **Server log.** The brief's `nohup ... > /tmp/antonio-3210.log` was not allowed (writing outside the project folder needs approval). I started `npx next start -H localhost -p 3210` as the one background command without the redirect; its output goes to Claude Code's task log, not `/tmp/antonio-3210.log`. The `kill $(lsof ...)` form was also blocked, so I looked up the PID and killed it directly.
- **No visual check.** I had no browser in this session, so I have not seen the page. Everything above comes from the build, the HTML and the CSS. Rui should look at Day and Night at 1920, 1280 and on a phone, and try the hover, wheel and Cmd+K.

## Unsure of
- **Commit trailers.** The brief asks for the Co-Authored-By and Claude-Session lines, and the earlier commits on this branch have them, but Rui's global CLAUDE.md says no AI attribution in commits. I followed the brief. If the global rule should win, these commits need rewording before merge.
- Scratch files: while checking the HTML I saved three files in `.next/` (`check-home.html`, `check-library.html`, `check-foundations.html`). `.next` is build output and ignored by git; I left them because this run may not delete files. The next build or `rm -rf .next` clears them.
- Search button icon uses `data-icon="inline-start"` so the Button gives it its tighter start padding, as the stock Button expects.

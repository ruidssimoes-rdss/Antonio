# REPORT pages-01: Homepage E, then the new component page

27 Nov 2026, Claude Code, unattended run. Nothing merged, pushed, tagged or deployed. Figma and Vercel not touched.

## Commits
- `landing`: `c3f372b` feat: Homepage E: drum and release card
- `piece-pages`: `47c572c` feat: Piece pages: workbench template
- `piece-pages`: this report, chore: report for pages-01

Each code commit has its dated CHANGELOG line. Plain messages, no attribution.

## Not done, or done differently
- **Figma references not viewed.** The run instructions said never to touch Figma, so I skipped `get_screenshot` for nodes 13:506, 16:2 and 15:2 and built from the brief alone. Compare the screenshots below with the frames.
- **No icons added.** `piece-pages` already had SmartphoneIcon, TabletIcon, MonitorIcon and CodeIcon, with exactly the brief's paths. There is no `XIcon` in icons.tsx; the close button uses the existing `CloseIcon` (the same X).
- **Server log path.** `/tmp` and `nohup ... &` were not allowed here, so the server runs as the session's background task (`npx next start -H localhost -p 3210`), with no log file at /tmp/antonio-3210.log. During Brief 1 the same kind of background server ran for the screenshots, then was stopped before Brief 2. The one left running is on `piece-pages`, at http://localhost:3210.
- **Lint.** `npm run lint` also reports errors in `screenshots/render/` (old local tile scripts, git-ignored, not mine). On `src/`, only the two known errors (carousel.tsx, use-mobile.ts).

---

## Brief 1: Homepage E (`landing`)

### Recon
- Head was `9e0e83c` (brief commit, on top of `df2fae8`). Tree clean.
- Landing files: `src/app/page.tsx` (page and actions row), `src/components/landing/rolling-list.tsx` (sentence and rolling words), `mountain-panel.tsx`, `search-palette.tsx` (Search button and Cmd+K palette).
- Hero size: `text-2xl leading-7` (24/28) on phones, `sm:text-[32px] sm:leading-9` (32/36) from 640. Weight: no weight class, so it was already 400 computed. Words: Command menu, Buttons, Day & Night, Forms, Data display, Any space, Selection, Any interface.
- Animation: React state (`position`) in RollingList, a 2.4s timer calling setState, 300ms transform/opacity. The state lives in RollingList only; the page is a Server Component and MountainPanel is a sibling client component, so the old timer did not re-render the panel in this codebase (the hover bug was on the canvas version).

### What changed
- **New `src/components/landing/word-drum.tsx`.** The sentence and the drum. The timer (2200ms) moves the word spans through refs (`style.transform`, `style.opacity`, `data-active`), so only those spans change; React never re-renders, not even the drum. Each step: `translateY(1.1 line heights × offset) rotateX(-24deg × offset)`, origin left centre, perspective 600px on the box, opacity 1 / 0.45 / 0.25 / 0.1, 0 beyond three, 700ms `cubic-bezier(.2,.7,.2,1)`. The word that wraps from top to bottom jumps there unseen and slides in. Invisible copies of all words give the box the widest word's width and the sentence's baseline. Pauses while hovered. Reduced motion: only the active word, no timer. Screen readers: sentence and drum are aria-hidden, a visually hidden sentence ("A system built for cohesion with Command menu.") follows the current word.
- **Below 1024, or when the line does not fit,** the drum is its own block under the sentence: one row of space, then the three faded words, the active word, the three below.
- **`src/app/page.tsx`:** RollingList swapped for WordDrum; the actions row became the release card (rounded-xl, border, card fill, padding 10/10/10/12, gap 16; 40px "1.0" tile on the secondary fill; "Release 1.0 lands on 4 December." and "Read the changelog"; Browse components, then the Search icon button). Buttons wrap under the text below 640. `--pitch` removed from the hero (it was only for the old list). Layout classes untouched.
- **`search-palette.tsx`:** the trigger is now an Outline icon button, aria-label "Search". Same palette.
- **Changelog link:** no changelog route exists, so it is `href="#"` marked `{/* WIRE: changelog route */}`.

### Sizes
- Hero: **32px at 1440 and at 1920**, weight 400. No step down was needed: sentence plus widest word is 712px wide.
- Clear before the panel: 125px at 1280 and 1440, 388px at 1920. One line at 1280, 1440 and 1920.

### Checks (Playwright, Day and Night)
- One line from 1280 up, 32px or more clear: yes (above).
- Mountain hover while the drum runs: pointer moved across the panel, 3s apart, two ticks in between. 22% of the panel's pixels changed and the canvas is the same element throughout (not remounted).
- Pause on hover: same word after 5s hovered; advanced after leaving.
- Reduced motion: no change over 5s, only the active word visible.
- At 1024 and 390 the drum is its own block, its active line 155px (1024) and 120px (390) below the sentence.

### Screenshots
`screenshots/pages01-home-day-1920x1080.png`, `-day-1440x900`, `-day-1024x768`, `-day-390x844`, the same four with `night-`, plus `pages01-home-day-1920x1080-mid.png` and `pages01-home-night-1920x1080-mid.png` (1000ms after a tick), and `pages01-home-hover-a.png` / `-hover-b.png`.

### Uncertain
- **"Faintest text token".** António has one quiet text token, `--muted-foreground`; inactive words use it. The 1000ms-after-tick shot shows the drum settled, since the transition is 700ms.
- **`rolling-list.tsx` is now unused.** Not deleted (only deletions the brief names were allowed). Delete it when you are happy with the drum.
- **Lost behaviour:** the old list's wheel scrolling, arrow keys and click-to-pick are gone; the brief's drum has none of them.

---

## Brief 2: Component page (`piece-pages`)

### Recon
- Head was `174b9d8`. Tree clean.
- Files: header `src/components/site-header.tsx`; sidebar `src/app/library/sidebar.tsx` with `shell.tsx` and `layout.tsx`; template `src/app/library/piece-view.tsx`, used by `src/app/library/[slug]/page.tsx`; demos and code in `src/app/library/pieces.tsx` and `demos/`; theme toggle `src/components/theme-toggle.tsx`. The only Cmd+K search was the landing's `search-palette.tsx`.
- Command, Tooltip, Toggle Group, Kbd, Button and Separator all exist. No shadcn component added.

### What changed
- **Header** (`site-header.tsx` now a Server Component passing names and slugs only, so the demos never ship with the header; new `site-header-bar.tsx`): 56px including its full-width bottom border. Wordmark at the left. Centre dock: Toggle Group of two icon segments (Library, Foundations) in a hairline frame, each with a Tooltip and aria-label, active on the muted fill; add a row to `sections` for Motion. Right: search, then the theme Ghost icon button (moon in Day, sun in Night).
- **Search** (new `piece-search.tsx`): a 240px, 28px tall Outline button that reads "Search pieces" with a Cmd+K Kbd; an icon button below 768. Click or Cmd+K opens a Command dialog with Pages (Library overview, Foundations) and every piece; the current piece shows "This page". I did not reuse the landing's palette: it lives in `components/landing`, which this brief may not touch.
- **Sidebar** (`shell.tsx`, `sidebar.tsx`): 240px, right hairline, sticky under the header, scrolls on its own. Same nav. The current piece: muted fill, weight 500, its icon.
- **Main column:** max 1280, centred right of the sidebar, 40px top padding (24px sides on phones, 40px from 768).
- **Title row** (`piece-view.tsx`): name in 500, "/" and description in the quiet token. The toolbar and the "when to use" line are gone.
- **Workbench** (new `workbench.tsx`): one rounded-xl box, border, background, overflow hidden, 28px under the title, 640px tall from 1024.
  - Preview: 44px bar (preview theme with "Preview in Night" / "Preview in Day", divider, phone 390 / tablet 768 / full, full pressed by default; code toggle at the right, pressed while open). The demo is centred both ways. The preview theme puts `dark` (or `light`) on the preview container only; html is untouched.
  - Code panel: about 42%, left hairline, `bg-muted`. 44px header: "Code", then open in a new tab (`/library/<slug>/preview`), copy (check icon and "Copied" for 1.5s), divider, close. Body: plain monospace 12px on 20px, 20px padding, scrolls inside.
  - Closed: the preview takes the full width. The choice is saved in `antonio:code-panel` (try/catch, default open). A small script in the Library layout reads it before the first paint and sets `data-code-panel` on html; CSS hides the panel from that, so a closed panel never flashes open.
  - Below 1024: code under the preview, both full width, preview at least 480, code at most 360.
- **Previous and next:** "‹ Input" and "Input OTP ›", real neighbours, quiet token, 28px under the workbench. Option+arrows still walk the order.
- All chrome icons (header, preview bar, code panel) are 14px with `strokeWidth={16/14}`, passed as props. The Icon helper is unchanged.

### Code panel surface token
`--muted` (`bg-muted`). António has no separate "quietest surface" token, so this is the muted fallback the brief names. It is one step off the background on the warm scale in both themes: Day #f8f8f7 (100) on #fcfcfb (50), Night #2b2b2b (950) on #1f1f1e (975).

### Checks (Playwright)
- At 1920: content 1280 wide, 200px each side of it right of the sidebar; workbench 640 tall; code panel 42.0%; header 56.
- 1440: content 1120, workbench 640. 390: stacked, preview first, then code, sidebar hidden.
- Closed, then reload: closed both times, storage `closed`. Sampled every 25ms from first commit on reload: the code panel was never wider than 0. The code toggle opens it again.
- Preview Night with page Day: preview background #1f1f1e, html still `theme-light`.
- Phone width: demo frame 390.
- Header tooltip: "Foundations" shows on hover.
- Cmd+K: dialog opens; "Input Group" carries "This page".
- Button and Select pages: same template, own demo and code, neighbours Bubble / Button Group and Scroll Area / Separator.
- Every visible chrome icon: 14px, stroke-width 1.142857.
- Hex grep over the changed files: none. (pieces.tsx demo copy mentions `#E1E1E1`, unchanged.)
- `npm run build`, `npx tsc --noEmit`: clean. `eslint src`: only the two known errors.

### Screenshots
`screenshots/pages01-piece-input-group-day-1920x1080.png`, `-input-group-night-1920x1080.png`, `-input-group-day-1440x900.png`, `-input-group-day-390x844.png` (full page), `-input-group-code-closed-1920x1080.png`, `-input-group-code-closed-reload-1920x1080.png`, `-input-group-preview-night-1920x1080.png`, `-command-dialog-1920x1080.png`, `-header-tooltip-1920x1080.png` (crop), `-button-day-1920x1080.png`, `-select-day-1920x1080.png`.

### Uncertain
- **Code panel in Night:** the 975 to 950 step is the biggest jump on the scale, so it reads stronger than in Day. A softer step would need a new token, which is a theme edit and out of scope here.
- **Faint vs quiet token:** both use `--muted-foreground`; António has no fainter text token.
- **Popups in a Night preview:** Select menus, popovers and dialogs portal to the page body, so they follow the page theme, not the preview theme.
- **Full width:** the demo frame is as wide as its content (as before), capped at the preview; phone and tablet fill up to 390 and 768.
- **The "when to use" line** is no longer shown; the text stays in pieces.tsx.
- **Sidebar alignment:** Overview still sits in its 100px block; the pieces start 140px down, no longer level with anything since the toolbar is gone.
- **Header on other pages:** Foundations and the Library overview get the new header too; their own content is unchanged.
- **Client navigation** into the Library from another page skips the before-paint script; the workbench reads storage itself then, so a closed panel may show for one frame on that path only.

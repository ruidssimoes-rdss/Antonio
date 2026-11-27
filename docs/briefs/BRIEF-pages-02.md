# Pages 02: Rui's picks and the 27 Nov audit fixes (branch `piece-pages`)

Before anything: read CLAUDE.md, CHANGELOG.md and src/app/globals.css in /Volumes/Rui-Storage/Projects/Antonio. Use the premium-ui skill. All colour, radius, type and spacing come from António's variables and components; the only literal colour values allowed are the new tokens in section 1.1, written into globals.css. Icons come only from src/components/icons.tsx (vendored from iconmcp); MouseScrollIcon, PaperclipIcon and DatePickerIcon already exist there. Never read the archived Soma folder. Commit messages stay plain: no Co-Authored-By, session or "Generated with" lines.

Design references (Figma file gllRfilaqkgvVeCmv8WoNx, page "Round 2 · Audit and picks (27 Nov)"). If the Figma MCP is connected, look at them with get_screenshot first; if not, build from this brief alone.
- Audit board: 23:2
- Selected fill, option A (left column): 29:2
- Tooltip B: 31:2. Tooltip C: 32:2
- Scroll ticks while scrolling: 34:2. Ticks at rest: 39:2
- Workbench A: 35:2

## Goal
Piece pages get Rui's picks (Selected A, Tooltip B with C as the hint form, Scroll ticks that show only while in use, Workbench fitted to the window) and every issue from the 27 Nov audit is fixed, except the Library overview, which Rui is redesigning himself. The ticks become a new António piece, Scroll Progress.

## 0. Recon (read-only, no writes)
- `git switch piece-pages`. The tree must be clean. Report the head commit (expect de2de43).
- Report: where pressed and selected states are styled (toggle.tsx, toggle-group.tsx, the Library sidebar, the header dock); the tooltip parts in src/components/ui/tooltip.tsx and how Base UI's Tooltip.Arrow is used today; every element in the site chrome that scrolls (sidebar list, preview body, code panel body, /foundations and /library pages); how workbench.tsx sets the 640 height; the demo files for Carousel, Resizable, Input, Nav item; the Foundations colour table component.
- Load /library/<slug> in Night with Playwright and report the exact React hydration warning (error 418 in production) and which element differs.
- Continue to step 1 unless recon contradicts this brief.

## 1. Implementation

### 1.1 Theme tokens (globals.css, the one place literal values are allowed)
Add, in :root and .dark, with matching `--color-*` entries in `@theme inline`:
- `--selected`: Day #efefee (antonio 200), Night #353535 (antonio 900). The fill for every selected or pressed state.
- `--tooltip`: Day #fcfcfb (50), Night #2b2b2b (950). `--tooltip-foreground`: the foreground token's values. `--tooltip-border`: Day #e2e2e1 (300), Night #40403f (875).
- `--track`: Day #efefee (200), Night #353535 (900). Empty part of Progress and Slider, and Skeleton blocks.
Update the comment block above the tokens to list the three new ones.

### 1.2 Selected fill (pick A)
- toggle.tsx: pressed (`aria-pressed`, `data-[state=on]`) uses `bg-selected`. Hover stays `bg-muted`, so selected always reads stronger than hover.
- Toggle Group inherits from Toggle; check it and change it only if it sets its own pressed fill.
- Library sidebar current row, the header dock's active segment, and the workbench width toggles and code toggle: `bg-selected`.
- Anything else in src that uses `bg-muted` to mean selected or current: switch to `bg-selected` and list each file in the report. Leave `bg-muted` where it means a quiet surface.

### 1.3 Tooltip (pick B, with C as the hint form)
Rebuild TooltipContent in src/components/ui/tooltip.tsx:
- **Default (B):** `bg-tooltip text-tooltip-foreground`, 1px border in `border-tooltip-border`, rounded-lg, text-xs on 16px line height, padding 5px top and bottom, 10px sides, the theme's smallest shadow in Day and no shadow in Night, `sideOffset` 9.
- **Beak:** replace the current arrow with Base UI's Tooltip.Arrow rendering this inline SVG (22 by 8, viewBox 0 0 31 11). It hangs down from a tooltip placed on top; rotate it for the other sides from the arrow's `data-side`. Path 1, fill `var(--tooltip)`: `M 30.547 1 C 28.932 1 24.337 1.419 20.217 5 C 19.05 6.012 17.983 7.134 17.031 8.35 C 16.241 9.363 14.567 9.363 13.777 8.35 C 12.825 7.134 11.758 6.012 10.591 5 C 6.47 1.419 2.339 1 0.424 1 L 0.424 0 L 30.547 0 Z`. Path 2, fill `var(--tooltip-border)`: `M 0.398 1 C 2.314 1 6.446 1.42 10.565 5 C 11.732 6.013 12.799 7.135 13.752 8.352 C 14.517 9.332 16.112 9.363 16.93 8.443 L 17.006 8.352 C 17.958 7.135 19.025 6.013 20.192 5 C 24.312 1.42 28.907 1 30.522 1 L 30.522 2 C 29.039 2 24.718 2.392 20.849 5.755 C 19.731 6.725 18.708 7.8 17.795 8.965 C 16.605 10.492 14.153 10.492 12.963 8.965 C 12.05 7.8 11.027 6.725 9.909 5.755 C 6.271 2.593 2.645 2.059 0.753 2.005 L 0.398 2 Z`. The beak must sit flush on the border with no visible seam.
- **Hint form (C):** TooltipContent takes an optional `hint` prop. With a hint: title in weight 500, the hint on a second line in the quiet text token, padding 7px top and bottom, 10px sides, no beak, `sideOffset` 6, the same surface, border and shadow.
- Keep the existing open and close animation classes; real motion comes in the Motion round.
- Use the hint form on the header dock: Library, hint "Every piece, A to Z"; Foundations, hint "Colour, type, size and shape". Everywhere else stays plain.
- Update the Tooltip demo and code so the page shows the plain tooltip, every side, and one with a hint.

### 1.4 Scroll Progress, a new António piece (pick B, shown only while in use)
New file src/components/ui/scroll-progress.tsx, exporting `ScrollProgress` (wraps any scrolling area) and `PageScrollProgress` (tracks the window).
- **Scrolling area:** it renders the scroll container with `overflow: auto`, native scrollbar hidden (`scrollbar-width: none` and `::-webkit-scrollbar { display: none }`), and passes className and props through.
- **Ticks:** an aria-hidden overlay on the right edge, 4px in, vertically centred in the visible area. 30 ticks on a 13px pitch. If the area is shorter than 430, use as many as fit with 20px clear top and bottom. Each tick is 2px tall with full rounding. At rest a tick is 7px wide in the faint text token at 60 percent opacity. The current tick is 14px wide in the foreground token. Ticks are right aligned, so the current one grows to the left. Current index = round(scroll progress × (count minus 1)).
- **When they show:** only when the content overflows. They fade in (150ms) on scroll or when the pointer enters the area. They fade out (300ms) once the pointer has left and 800ms have passed since the last scroll. With prefers-reduced-motion they show and hide with no fade.
- **Edge fade at rest:** where content carries on past the top or bottom edge, that edge fades over 64px using `mask-image` on the scroll container. Top fade only when scrolled away from the top; bottom fade only when not at the bottom. No fade when it fits.
- **PageScrollProgress:** the same ticks, fixed to the right edge of the window, tracking window scroll. Hide the html scrollbar site wide in globals.css.
- **Use it in:** the Library sidebar list, the workbench preview body, the code panel body, /foundations and /library (PageScrollProgress).
- **New piece page:** add "Scroll Progress" to src/app/library/pieces.tsx in alphabetical order, slug `scroll-progress`, icon MouseScrollIcon. Description: "A scroll area whose scrollbar is a column of ticks that shows while in use. Not a shadcn piece." Add a demo in src/app/library/demos/scroll-progress.tsx: a 320 tall list of 40 release tags, and a short block that fits (no ticks, no fade). Code panel shows its usage. Two to four "use" lines in the file's existing style. If any page states the piece count as a literal number, derive it from the pieces list instead.

### 1.5 Workbench fitted to the window (pick A)
- From 1024 wide up, the workbench height is `max(640px, the window height minus everything above it, minus 28px gap, the Previous and Next row and 24px bottom padding)`. At 1920 x 1080 this comes to about 880. Use `dvh`. Previous and Next stay under the workbench.
- The preview body scrolls inside its ScrollProgress when a demo is taller. Short demos stay centred both ways. Tall demos start at the top with the existing top padding.
- Below 1024 wide nothing changes.

### 1.6 Audit fixes
1. **Demos cut off** (Accordion, Aspect Ratio, Attachment, Bubble, Button Group, Calendar, Carousel, Chart, Code Block, Empty, Input, Input Group, Item, Message, Questionnaire, Radio Group, Skeleton, Textarea, Toggle Group): solved by 1.4 and 1.5. Verify every one either fits or scrolls with ticks, and nothing is hidden.
2. **Carousel demo:** "Several at once" shows two cards at a time, inside a wider carousel than "One at a time". Card edges and corners must not be clipped: give each item the inner padding stock shadcn uses so borders sit inside the clip. Card text never breaks mid word. The Vertical example gets a fixed height that shows two whole cards.
3. **Resizable demo:** the Vertical and Nested groups get a fixed height. Give panels minimum sizes so no label is cut.
4. **Code panel:** lines soft wrap at the panel width (`white-space: pre-wrap`, `overflow-wrap: anywhere`). No sideways scroll.
5. **Tracks:** Progress track, Slider track and Skeleton use `bg-track`.
6. **Icon strokes at 1px everywhere:** in the Icon helper in icons.tsx, set the default `strokeWidth` to 1 and add `vectorEffect="non-scaling-stroke"` to every child, through a class on the svg and one rule in globals.css (`.icon * { vector-effect: non-scaling-stroke }`), so strokes draw at 1px at any size. Then remove every `strokeWidth={16 / 14}` and other strokeWidth overrides on chrome icons. Check that no stock ui component passes its own stroke width.
7. **Input demo:** replace the native file field with an Outline button "Choose file" (PaperclipIcon) next to quiet text "No file yet", driving a visually hidden file input. When a file is picked, the text shows its name. For the date field, hide the browser's own picker icon (keep it clickable through a transparent overlay) and show DatePickerIcon at the right end, in an Input Group.
8. **Nav item demo:** text-sm, with the same row height and padding as the Library sidebar rows.
9. **Foundations colour table (quick fix only, the page redesign comes later):** the table spans the full content width under its section intro instead of beside it. The Use column is at least 280 wide and wraps normally. No sideways scroll.
10. **Night hydration error:** fix the mismatch recon found, by rendering the theme-dependent part only after mount (useSyncExternalStore or a mounted flag). The console in Night must be clean on every page.

Scope guard: touch only globals.css (1.1 and the two CSS rules named above), icons.tsx (the Icon helper only), toggle.tsx, toggle-group.tsx if needed, tooltip.tsx, progress.tsx, slider.tsx, skeleton.tsx, the new scroll-progress.tsx, the site header, the Library sidebar, shell and layout files under src/app/library, workbench.tsx, pieces.tsx, the demos named above plus the new one, the Tooltip demo, the Foundations page, and any file using `bg-muted` for selection (each listed in the report). Do not touch the Library overview page layout (/library), apart from adding PageScrollProgress and the piece count fix.

## 2. Do NOT
- No new packages.
- No changes to the landing or the `landing` branch.
- No redesign of /library or /foundations beyond the items above.
- No springs. No motion beyond the tick fades and the existing tooltip classes.
- No push, deploy or remote. No merges: fast forwarding main to landing and merging piece-pages waits for Rui.
- No em or en dashes in copy, comments or docs. No personal pronouns in site copy.

## 3. Verification
- `npm run build`, `npx tsc --noEmit` and `npm run lint` are clean, apart from the two known lint errors in stock carousel.tsx and use-mobile.ts.
- Restart the server: stop whatever is on port 3210, `rm -rf .next/cache`, build, then `nohup npx next start -H localhost -p 3210 > /tmp/antonio-3210.log 2>&1 &` and wait 8s.
- Run `/usr/bin/python3 screenshots/audit27/audit.py`, then `python3 screenshots/audit27/summarise.py`. Expect: no CLIPPED or TALL entries other than the known screen-reader-only false positives (Checkbox, Combobox, Label, Pagination, Progress, Radio Group, Select, Switch inputs and labels), no ERR lines in Night, and no native scrollers in site chrome. Paste the summary into the report.
- With Python Playwright, save to screenshots/ with prefix `pages02-`, at 1920 x 1080 unless stated:
  - Calendar in Day and Night; Calendar at 1440 x 900; the Calendar preview mid scroll with ticks showing, and again at rest 1.5s later with the bottom fade.
  - The sidebar mid scroll with ticks.
  - Header dock with the Foundations hint tooltip open; the preview toolbar's "Preview in Night" tooltip open in Day and in Night.
  - The Toggle and Toggle Group pages (selected fill), in Day and Night.
  - Carousel, Resizable, Input, Nav item, Progress, Slider, Skeleton.
  - The new Scroll Progress page.
  - /foundations at 1920 x 1080.
- Check: the workbench is about 880 tall at 1080 and 640 at 900 tall or less; selected is visibly stronger than hover; icons measure 1px strokes at 12, 14, 16 and 24px.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Beak shows a line where it meets the tooltip | Beak drawn outside the border box | Overlap the beak 1px onto the border, fill path drawn over the border edge |
| Ticks flash on page load | Visibility state starts true | Start hidden; show only on scroll or pointer enter |
| Fade mask shows when content fits | Mask applied unconditionally | Toggle top and bottom fade from scroll position and overflow |
| Icons look thinner on 2x screens | non-scaling-stroke at 1 draws 1 CSS px, which is 2 device px | That is correct: 1px means 1 CSS px, same as the chrome today |
| Night still logs a hydration error | Theme read during server render | Render theme-dependent icons and labels after mount |

## 5. Report back
Write docs/briefs/REPORT-pages-02.md. Add one dated line to the top of CHANGELOG.md: "27 Nov 2026. Pages 02: selected fill, bordered tooltip with hint form, Scroll Progress piece, fitted workbench, audit fixes." Commit "Pages 02: picks and audit fixes", then commit the report on its own. Report the files changed, every `bg-muted` that became `bg-selected`, the hydration cause and fix, the audit summary, the screenshot paths, and anything skipped or uncertain.

# Report: Motion 01, Rui's motion picks

Branch `motion-01`, made from main at 8b6c881 (as expected; tree clean apart from the brief, tracking origin/main). Nothing pushed, merged, deployed, and no remotes touched.

## Recon (before any change, line numbers at 8b6c881)
- **Code panel** (src/app/library/workbench.tsx): open or closed lives on `<html data-code-panel>` (read or seeded from localStorage `antonio:code-panel` in `codePanelOpen`, 38-48; written by `setCodePanelOpen`, 50-57), set before paint by a one-line script in src/app/library/layout.tsx:12 and src/app/foundations/layout.tsx:12. The panel took part in the flex row (`lg:w-[42%] lg:shrink-0`) and was hidden with `in-data-[code-panel=closed]:hidden` (166). The Close code button and its separator sat in the panel header (188-193).
- **Preview width**: `maxWidths` (28) phone 390, tablet 768, full undefined; a single-select ToggleGroup in the preview bar (117-142); the frame took `style={{ maxWidth }}` with `w-full`, or `w-fit max-w-full` for full (243-246), so "full" is the demo's own width, not the stage's.
- **Theme toggle** (src/components/theme-toggle.tsx:9-23): `setTheme` flip, Moon and Sun icons swapped by `dark:`. ThemeProvider (src/app/layout.tsx:31-37): `attribute="class"`, `value={{ light: "theme-light", dark: "dark" }}`, `disableTransitionOnChange`.
- **Drum** (src/components/landing/word-drum.tsx): `place()` (30-35) sets transform and opacity by distance; words carry `transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]` (139).
- **Tooltip** (src/components/ui/tooltip.tsx:83): `bg-tooltip border-tooltip-border`, slide-in-from-*-2 plus zoom-in-95 and fade, zoom-out-95 on close. --tooltip, --tooltip-foreground, --tooltip-border in globals.css (Day 154-156, Night 202-204).
- **Ticks**: Scroll Progress faded the whole tick column at once (container opacity, 150 in, 300 out, scroll-progress.tsx:94-95), hidden 800ms after the last change (`useTickVisibility`, 51-78). The Slider ruler did the same on its container (slider.tsx:411-412), shown by `showRuler` (232-236).
- **Tabs, ToggleGroup, Switch**: all Base UI. Tabs painted the active tab's own fill (tabs.tsx:62) and the line variant used an `after:` line per trigger (63). ToggleGroup items took `aria-pressed:bg-selected` from toggle.tsx. Switch used `transition-all` on the track and `transition-transform` on the thumb.
- **Menu rows**: one `menuRow` string in dropdown-menu.tsx:21 with `data-highlighted:bg-popover-accent` (red tint on destructive rows); context-menu.tsx imports `menuRow`; Menubar renders Dropdown Menu pieces, so all three share it.
- **Sidebar** (src/components/ui/sidebar.tsx): `collapsible="offcanvas"` by default (155); the gap shrank to 0 (218-228) and the container slid off by `left: calc(var(--sidebar-width) * -1)` (229-241), 200ms linear. Demo: src/app/library/demos/sidebar.tsx, trigger inside the inset's own header (102-105), no collapsible group.
- **Motion foundation**: `motionCode` in src/app/foundations/foundations.tsx:102-109.
- **Base UI 1.9.0** ships `Tabs.Indicator` (with --active-tab-left, -top, -width, -height). Neither `motion` nor `framer-motion` is installed; none added.

## Commits
1. "Motion 01: Rui's motion picks" (code, README.md, CLAUDE.md, CHANGELOG.md).
2. "chore: brief and report for motion-01".

## Files changed
- src/app/globals.css: motion variables, `@theme inline` ease wiring, duration utilities, view-transition CSS.
- src/components/ui/use-glide-highlight.ts (new): the shared highlight hook, plus `motionMs` (reads a motion variable in ms for the Web Animations API).
- src/app/library/workbench.tsx, src/components/theme-toggle.tsx, src/components/landing/word-drum.tsx, src/components/ui/tooltip.tsx, scroll-progress.tsx, slider.tsx (ruler only), tabs.tsx, toggle-group.tsx, dropdown-menu.tsx, context-menu.tsx, switch.tsx, sidebar.tsx.
- src/app/library/demos/sidebar.tsx: three folding groups (Projects, Library, Recents) and a set width.
- src/app/foundations/foundations.tsx: motionCode.
- README.md (two credit lines), CLAUDE.md (motion line), CHANGELOG.md.
- menubar.tsx needed no edit: its content is Dropdown Menu's.

## Variables added (globals.css, :root, Day and Night alike)
| Variable | Value |
|---|---|
| --ease-drum | cubic-bezier(.2, .7, .2, 1) |
| --ease-even | cubic-bezier(.4, 0, .2, 1) |
| --duration-overlay | 100ms |
| --duration-quick | 150ms |
| --duration-move | 300ms |
| --duration-theme | 400ms |
| --grain | SVG data URI: fractalNoise, baseFrequency .9, 2 octaves, greyed (saturate 0), opacity .14, 120 by 120, tiles |

`ease-drum` and `ease-even` come from `@theme inline`. Tailwind 4 has no theme namespace for durations, so `--duration-*` in `@theme inline` made no utility; `duration-overlay`, `duration-quick`, `duration-move` and `duration-theme` are four small `@utility` blocks instead (they set `transition-duration` and `--tw-duration`, so tw-animate's enter and exit use them too).

## What each item does now
- **1.2 Code panel.** From lg the panel is absolute at the right (42%) and never moves; the Preview sits above it (z-10, bg-background, 1px border-r) and animates width 58% to 100%, 300ms ease-in-out. Closed, the preview is `calc(100% + 1px)` so its edge tucks under the box border. The panel goes `invisible` after a 300ms visibility delay and is `inert` at once; opening shows it at once. Close code button and separator removed; Open in a new tab and Copy stay. The width transition is only switched on after mount; the html attribute and localStorage are untouched. Below lg: stacked, a closed panel is `display: none`, no motion.
- **1.3 Screen size.** The frame is measured before and after the change and its width animated with the Web Animations API (300ms, --ease-even); max-width lets go during the move, then the layout takes over again, so "full" (the demo's own width) animates at both ends with no jump. It stays centred (m-auto). Only on a user change; reduced motion jumps. The device toggle gets the 1.8 highlight.
- **1.4 Day and Night.** Magic UI pattern: `startViewTransition`, inside it `flushSync(setTheme)` plus the html class (`theme-light` or `dark`) and color-scheme set directly; on `ready`, `::view-transition-new(root)` clip-path circle from the button centre to the farthest corner, 400ms ease-in-out. Root cross fade off in globals.css. No API or reduced motion: instant. Button, label and icons unchanged; `disableTransitionOnChange` kept. Credit in the file and README. The preview's own theme button is untouched.
- **1.5 Drum.** `filter: blur(0 / 1.2 / 2.4 / 3.6px)` by distance, filter added to the 700ms transition. Reduced motion: no blur.
- **1.6 Tooltip.** In: 150ms fade plus a 4px move toward the trigger on the drum curve (motion-safe only). Out: 100ms fade. No zoom. Glass: `bg-tooltip/55`, `backdrop-blur-[6px]`, `--grain` on top, `border-tooltip-border/80`.
- **1.7 Ticks.** Each tick fades on its own with an inline `transition-delay`: 20ms per step from the current tick (Scroll Progress) or the thumb's nearest tick (Slider ruler) on show; (largest distance minus own) times 20ms on hide. Same 150 in, 300 out, 800ms hide. The delay rides on the same render as the opacity change, so it is in place when the fade starts. Reduced motion: no transition.
- **1.8 Highlights.** Tabs: Base UI `Tabs.Indicator` moves (translate, width, height) 300ms --ease-drum; per-trigger active fill and `after:` line removed; text colour 150ms; a new panel fades and rises 4px over 150ms, only after the user has changed tab (a `data-changed` flag on the root), so nothing moves on load. The line variant draws the line with the same indicator. While the list resizes, a `data-resizing` flag turns the glide off. Focus ring stays on the trigger. ToggleGroup: single-select groups get one highlight (300ms --ease-drum, `bg-selected`), pressed items lose their own fill; `multiple` groups keep per-item fills. Menus: Dropdown, Context and Menubar content and sub content each hold one highlight (150ms --ease-drum, `bg-popover-accent`, red tint on destructive rows) that follows `data-highlighted`, so mouse and keyboard move the same element. First row: placed at once, no glide from nowhere; leaving the paper: 100ms fade. Checked rows keep `--popover-selected` on their own. Mount and resize: placed at once.
- **1.9 Switch.** Look unchanged. Web Animations API on the thumb: stretch to 1.4 at mid travel, 0.9 at 80 percent, settle, 300ms --ease-drum, anchored at the trailing edge. Track colour 320ms, hover scale 1.035 over 150ms. Reduced motion: none of it.
- **1.10 Sidebar.** Offcanvas only: the panel stays at left 0; the gap closes 300ms ease-in-out; the inset sits above (z 11) on its opaque background; the panel is `invisible` after 300ms and `inert` at once, shown at once on open. Icon mode and the mobile Sheet unchanged. Folding groups: any CollapsibleContent directly inside a SidebarGroup folds with grid rows 1fr to 0fr and opacity, 200ms, and the trigger's last icon (the chevron) turns 180 degrees; Base UI's starting and ending styles drive it, so the panel unmounts only after the fold.

## Switch scrub
Added, and it works. Press and move more than 3px: the thumb follows the pointer inside the track and stretches with speed (up to 1.4); on release it flips if past the middle (by calling the switch's own click, so Base UI does the toggle and fires onCheckedChange), else it squishes back to where it was. The native click that follows a drag is swallowed. Checked in Playwright: drag from off to on flips (both runs ended on), a 4px nudge does not flip, Space by keyboard still toggles, label clicks and controlled use go through Base UI unchanged. `touch-action: pan-y` on the switch so a sideways drag works on touch.

## Checks
- `npx tsc --noEmit` clean. `npm run build` clean. `npm run lint`: only the two known stock errors (carousel.tsx, use-mobile.ts).
- localhost:3210 serves this branch (`next start` on a fresh build). /, /library, /foundations, /foundations/motion, /library/tabs, sidebar, switch, menu and /library/tabs/preview return 200; the audit loaded all 66 pieces in Day and Night (132 pages) with no failures.
- Keyboard (record.json): with the code panel closed, 80 Tabs through /library/sidebar never landed in the Code panel (0). With the demo sidebar closed, 40 Tabs forward and 10 back never landed in it (0).
- Reduced motion: the theme swaps at once (still shows full Night at 180ms); the tab indicator has `transition-property: none` (it jumps) and the panel keeps the fade with a 0 rise.
- No page errors in any clip.

## Clips and stills (screenshots/motion01/, gitignored, 1280 by 800)
- Clips: `motion01-<item>-<day|night>.webm` for code-panel, screen-size, day-night, drum, tooltip, ticks, tabs, toggle-group, menu-hover, switch, sidebar (22), plus `motion01-day-night-reduced.webm` and `motion01-tabs-reduced.webm`.
- Stills at mid motion: `motion01-<item>-<day|night>-mid.png` for each, plus `motion01-day-night-reduced-mid.png` and `motion01-tabs-reduced-mid.png`.
- Scripts: screenshots/motion01/record.py (clips, stills, keyboard; results in record.json) and probe.py (state checks).

## Audit (screenshots/audit27/audit.py, summarise.py)
```
breadcrumb           day   TEXTCUT span "More"; span "Show hidden pages"; span "More"
carousel             day   CLIPPED carousel-item "CardDefault and small" [434..770 of 740]; carousel-item "DialogForm and confirmation" [770..1106 of 740]; carousel-item "SelectSingle choice from a list" [1106..1442 of 740] | TEXTCUT span "Previous slide"; span "Next slide"; span "Previous slide"
checkbox             day   CLIPPED input [-441..-440 of 740] (x3)
combobox             day   CLIPPED input [-441..-440 of 740] (x3)
label                day   CLIPPED input [-441..-440 of 740]
message-scroller     day   TEXTCUT span "Scroll to end"
pagination           day   CLIPPED input [-441..-440 of 740] | TEXTCUT span "More pages"
progress             day   CLIPPED span "x" [-441..-440 of 740] (x3) | TEXTCUT span "x" (x3)
radio-group          day   CLIPPED input [-441..-440 of 740] (x3)
scroll-area          day   CLIPPED figure "TabsLibrary" [707..819 of 740]; figure "TableLibrary" [835..947 of 740]; figure "BadgeLibrary" [963..1075 of 740]
select               day   CLIPPED input [-441..-440 of 740] (x3)
sidebar              day   TEXTCUT span "Toggle Sidebar"
switch               day   CLIPPED input [-441..-440 of 740] (x3)
(Night: the same thirteen lines)

scrollers: [('Messages Y', 2)]
demo strokes: [('1', 930)]
selected bg: [(('day', 'rgba(0, 0, 0, 0)'), 66), (('night', 'rgba(0, 0, 0, 0)'), 66), (('day', 'rgb(239, 239, 238)'), 65), (('night', 'rgb(53, 53, 53)'), 65)]
library scrollers: []
foundations scrollers: []
```
The same list as after pages 04 (screen-reader-only labels, carousel slides off screen, the sideways Scroll Area demo). Two expected differences: strokes 916 to 930 are the new Sidebar demo icons and chevrons, all 1px; and "selected bg" now reads transparent on every page because the pressed device toggle in the preview bar no longer paints its own fill: the sliding highlight under it does (rgb 239 239 238 Day, 53 53 53 Night, the same --selected). The stage reads 740 tall where pages 04 read 741; I did not trace that 1px.

## Calls made and uncertain
- **Tooltip beak.** A child cannot blur the page behind its parent's backdrop blur, so the beak cannot be true glass. It is filled with the colours the body shows over the page background, mixed solid (tooltip 55 percent over --background, border 80 percent over --background). It still covers the body's border where it opens, so there is no seam, and over a plain page it matches exactly; over busy content the 22 by 8 beak is not blurred.
- **Literal numbers.** The brief's own numbers that are not motion variables stay literal: Switch track 320ms, hover 1.035, stretch 1.4 and 0.9, ripple 20ms per step, fold 200ms, drum 700ms, Sidebar and code panel `ease-in-out`.
- **Sidebar title padding.** Skipped: the demo's trigger sits inside the page's own header and moves with it, so it never sits over the page.
- **Sidebar rail.** The panel no longer slides, so when the offcanvas sidebar is closed the rail is hidden with it; reopen is the trigger or Cmd+B. Stock let the rail peek at the edge.
- **Sidebar demo width.** Its box is now `w-160 max-w-full` (640px). At full width the frame takes the demo's own width; with `w-full` the frame shrank and re-centred as the gap closed, so the panel appeared to move.
- **Sidebar code string.** The Sidebar demo now shows folding groups; the code sample in pieces.tsx is outside the brief's file list and is unchanged.
- **Motion specimen.** The Motion foundation page's timing table lives in src/app/foundations/specimens.tsx, outside the file list, so only its code (motionCode) was updated. The table still lists the old timings.
- **Toggle group with spacing 0.** The highlight takes the group's corner radius on every item, so in the joined "Outline, pick one" demo the middle item's highlight has rounded corners where the items themselves are square.
- **Menu highlight after leaving.** Base UI clears the row highlight when the pointer leaves the paper (checked), so the fade is driven by that; the hook also fades on pointerleave and, on the next pointer move or key inside, places the highlight at once rather than gliding from where it was.
- **Inset z-index.** SidebarInset is `z-[11]`, one above the panel's `z-10`, to slide over it.
- **Build cache.** `next build` reused stale CSS twice after globals.css changed (new rules missing). Deleting .next before building fixed it; the server now runs a fresh build. Worth knowing if a CSS change ever seems to do nothing.
- **Server.** Started with `nohup npx next start -H localhost -p 3210 > /tmp/antonio-3210.log`, replacing the earlier one, which was serving the old main build.

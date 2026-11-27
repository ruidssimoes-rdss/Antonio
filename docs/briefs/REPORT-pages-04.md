# Report: Pages 04, Menu B, Slider C, Foundations B

Branch `pages-04`, cut from main at 2808c38 (as expected; tree clean apart from the brief). Nothing pushed, deployed or merged.

## Recon
- Figma: the MCP asked for a permission this session did not have, so everything was built from the brief alone.
- Importers. dropdown-menu.tsx: overview.tsx, menubar.tsx, demos menu, breadcrumb, button-group, card; pieces.tsx (code string). context-menu.tsx: demos/context-menu.tsx; pieces.tsx (code). menubar.tsx: demos/menubar.tsx; pieces.tsx (code). select.tsx: demos select and pagination; pieces.tsx (code). combobox.tsx: demos/combobox.tsx; pieces.tsx (code).
- Classes before: rows `gap-1.5 rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground`, checkbox and radio rows `pr-8 pl-1.5` with a CheckIcon indicator (menubar's on the left, `pl-7`); labels `px-1.5 py-1 text-xs font-medium text-muted-foreground` (menubar's `text-sm font-medium`); separators `-mx-1 my-1 h-px bg-border`; shortcuts `ml-auto text-xs tracking-widest text-muted-foreground`; content `rounded-lg bg-popover p-1 shadow-md ring-1 ring-foreground/10`.
- Kbd: a `<kbd>`, `h-5 min-w-5 rounded-sm bg-muted px-1 text-xs font-medium text-muted-foreground`.
- Slider before: stock Base UI, `thumbAlignment="edge"`, 12px round thumb in `bg-white`, Indicator in `bg-primary`. `<Slider` rendered in demos/slider.tsx and demos/progress.tsx (plus the pieces.tsx code string). Demo rows: Default 50, Range 25 to 50, Multiple thumbs, Controlled 0 to 1, Vertical pair, Disabled.
- /foundations rendered one long page (colour table, type, sizes, button states). readTheme() read globals.css with `readFileSync` and pulled `--name: value` pairs out of the `:root,\n.light` and `.dark` blocks.
- Header dock: SiteHeaderBar picks the active segment with `pathname.startsWith(href)`, so /foundations/<slug> was already covered. isPiecePage() (`/^\/library\/[^/]+$/`) was used only by LibraryShell, to decide whether a route gets the sidebar.
- Neither `motion` nor `framer-motion` is installed. All 18 icons named in 1.1 exist in icons.tsx; nothing added.

## Commits
1. "Pages 04: Menu B, Slider C, Foundations B" (all code, CLAUDE.md, README.md, CHANGELOG.md).
2. "chore: brief and report for pages-04".

## Files changed
- src/app/globals.css: new variables, `@theme inline` wiring, the antonio scale block, comment.
- CLAUDE.md: the Motion rule. README.md: Credits. CHANGELOG.md: one line.
- src/components/ui/dropdown-menu.tsx, context-menu.tsx, menubar.tsx: Menu B.
- src/components/ui/select.tsx, combobox.tsx: popup and row classes only.
- src/components/ui/slider.tsx: rebuilt.
- src/app/library/pieces.tsx: `groupIcons`, the Menu and Slider code strings.
- src/app/library/page.tsx, overview.tsx: the filter menu.
- src/app/library/demos/menu.tsx, slider.tsx (rebuilt); context-menu.tsx, menubar.tsx (shortcuts as one Kbd per key).
- src/app/library/shell.tsx, sidebar.tsx, layout.tsx: a `label` prop for the aria label.
- src/components/site-header-bar.tsx: isPiecePage matches /foundations/<slug>.
- src/app/library/workbench.tsx, piece-view.tsx, [slug]/page.tsx: `slug` became `previewHref` (see Uncertain).
- src/app/foundations: page.tsx (index, rewritten), layout.tsx, [slug]/page.tsx, foundations.tsx, art.tsx, specimens.tsx, theme.ts (readTheme, extended).

## Theme variables added
| Variable | Day | Night |
|---|---|---|
| --popover (Night changed) | #fcfcfb | #2b2b2b (was #1f1f1e) |
| --popover-border | #e2e2e1 | #40403f |
| --popover-accent | #f5f5f4 | #353535 |
| --popover-selected | #efefee | #40403f |
| --paper-shadow | as brief | as brief |
| --thumb-shadow | as brief | as brief |
| --range | #353535 | #bebebd |

Wired as `--color-popover-border`, `--color-popover-accent`, `--color-popover-selected`, `--color-range`, `--shadow-paper`, `--shadow-thumb`. `--antonio-50` to `--antonio-990` (23 steps) sit in their own `:root` block. No Night value is lighter than #e2e2e1.

## Menu B: what did not apply cleanly
- **Shared classes.** The row, label, separator, shortcut and paper classes live once in dropdown-menu.tsx and are imported by context-menu.tsx and menubar.tsx, so the three cannot drift. Menubar now passes straight through to Dropdown Menu for items, labels, separators, shortcuts and sub menus.
- **Highlight.** Rows use `data-highlighted:bg-popover-accent` (Base UI's highlight attribute) in place of `focus:bg-accent`, which now appears nowhere in the three files.
- **Checked and hovered.** A checked radio row keeps the selected fill when hovered (otherwise hover would hide the choice). Same for Select and Combobox.
- **Key caps.** In Night, Kbd's `bg-muted` (#2b2b2b) equals the new Night paper, so the caps would vanish. The shortcut holder gives its caps `bg-popover-selected` instead; kbd.tsx is untouched.
- **Width.** `min-w-64` applies unless the caller's className sets a `w-` width (the context menu demo keeps its `w-48`, the card demo its `w-40`).
- **Menubar label** was `text-sm font-medium`; it now matches the other two (`text-xs`, muted).
- **Select and Combobox.** Paper, 30px rows, hover and chosen fills; each keeps its CheckIcon. Tailwind's `data-selected:` variant (from shadcn's variant file) means `data-selected="true"`, but Base UI writes an empty attribute, so these rows use `data-[selected]:`. The Combobox's padding sits on its list (its popup also holds the search field), and the field inside moved from 4 to 6px inset to line up.
- **Sub menus** use the same paper; their offset moved from -3 to -7 to match the new 6px padding plus 1px edge.

## Slider: how the spring is tuned
One `Spring` class in slider.tsx (semi-implicit Euler in 1/240s steps, mass 1, snaps exactly to the target once within its precision). Three tunings:
- **Firm** (thumb grow to 18 by 26, the 1.08 pop, following the stretch while pulling): stiffness 520, damping 46, just past critical (ratio about 1.01). Settles in about 250ms with no overshoot.
- **Rubber** (track snap back on release): stiffness 300, damping 19, ratio about 0.55. One soft overshoot of about 12 percent (at most 1.4px on a 12px stretch).
- **Sway** (value tag back to upright): stiffness 260, damping 26, ratio about 0.8.
- Stretch is `min(12, 1.2 * sqrt(px past the end))`, so 100px past the end reaches the full 12px; the track thins to 3px (scaleY 0.75) in step. Tag tilt is the smoothed pointer speed times 10, clamped to 8 degrees either way, and returns to 0 once the pointer has been still for 60ms.
- Reduced motion: springs jump straight to their end state, stretch and tilt stay at 0, the ruler and tag use `motion-reduce:transition-none`.
- The thumb sits centred on its value (`thumbAlignment="center"`), with the control inset 7px each side, so the fill ends at the thumb's centre and the ruler's ticks line up with it.

## Checks (screenshots/pages04.json)
- `npx tsc --noEmit` clean. `npm run build` clean, no warnings (an early tracing warning from readTheme's file reads was fixed by fixed paths). `npm run lint`: only the two known stock errors, carousel.tsx and use-mobile.ts.
- No `CheckIcon` and no `focus:bg-accent` left in dropdown-menu, context-menu or menubar.
- Row heights 30 in every open menu (filter, Token options, context menu, menubar, Select).
- Filter: 256 wide, "Type" label, icon on all nine rows, All Types chosen with `rgb(239, 239, 238)` Day and `rgb(64, 64, 63)` Night (popover-selected), weight 500; Overlays hover `rgb(245, 245, 244)` / `rgb(53, 53, 53)`. Counts 64, 5, 15, 12, 6, 15, 5, 3, 3.
- Paper measured: 12px corners, 6px padding, edge `rgb(226, 226, 225)` Day, `rgb(64, 64, 63)` Night; Night surface `rgb(43, 43, 43)`.
- Slider ruler opacity: 0 at rest, 1 while held, 0 again 1.5s after release, in both modes. Held thumb 18 by 26, tag showing. Ticks while held: 7, 4, 4, 4, 4, 7 ... 10, 14, 10 ... 7. Past the end: `scaleX(1.049) scaleY(0.75)` (12px on the track); back to none after release.
- Keyboard on Volume: ArrowRight 65, Shift+ArrowRight 75, ArrowLeft 74, Home 0, End 100, PageDown 90; ruler 1 after each key, 0 after idling; the tag stays hidden on keys. Text size: arrows step mark to mark (L, XL, L), Home XS.
- Reduced motion emulated: no element in any Slider has a transform transition; the thumb is 18 by 26 on the first frame after press; past the end the track gets no transform.
- All twelve /foundations slugs render with the sidebar and their own active link; Previous and Next wrap (Colour's previous is Day and Night, Day and Night's next is Colour); Option+Left from Colour went to Day and Night and Option+Right back.
- Colour table Night values: lightest is #e2e2e1 (300); every hex is matched to a step, Destructive reads "Red".
- Foundations dock segment `aria-pressed="true"` on /foundations and all twelve pages, Day and Night.
- No sideways scroll on /foundations at 1440 and 390.
- No em or en dashes in any file touched.

## Screenshots (screenshots/, 1920 x 1080 unless named; gitignored)
- pages04-library-filter-day.png, -night.png
- pages04-menu-day.png, -night.png
- pages04-context-menu-day.png, -night.png; pages04-menubar-day.png, -night.png
- pages04-select-day.png, -night.png
- pages04-slider-rest-, -held-, -marks- (cropped to the Text size slider), -stretch- (Brightness past the end), each -day and -night
- pages04-foundations-day.png, -night.png, -hover-day.png, -hover-night.png
- pages04-foundations-<slug>-day.png and -night.png for all twelve
- pages04-foundations-1440x900.png, pages04-foundations-390x844.png

Script: screenshots/pages04.py. The server ran as a background task, not with `nohup ... > /tmp/antonio-3210.log`: writing to /tmp needed a permission this run did not have. Same build, same command otherwise.

## Audit summary
```
breadcrumb           day   TEXTCUT span "More"; span "Show hidden pages"; span "More"
carousel             day   CLIPPED carousel-item "CardDefault and small" [435..771 of 741]; carousel-item "DialogForm and confirmation" [771..1107 of 741]; carousel-item "SelectSingle choice from a list" [1107..1443 of 741] | TEXTCUT span "Previous slide"; span "Next slide"; span "Previous slide"
checkbox             day   CLIPPED input [-441..-440 of 741] (x3)
combobox             day   CLIPPED input [-441..-440 of 741] (x3)
label                day   CLIPPED input [-441..-440 of 741]
message-scroller     day   TEXTCUT span "Scroll to end"
pagination           day   CLIPPED input [-441..-440 of 741] | TEXTCUT span "More pages"
progress             day   CLIPPED span "x" [-441..-440 of 741] (x3) | TEXTCUT span "x" (x3)
radio-group          day   CLIPPED input [-441..-440 of 741] (x3)
scroll-area          day   CLIPPED figure "TabsLibrary" [708..820 of 741]; figure "TableLibrary" [836..948 of 741]; figure "BadgeLibrary" [964..1076 of 741]
select               day   CLIPPED input [-441..-440 of 741] (x3)
sidebar              day   TEXTCUT span "Toggle Sidebar"
switch               day   CLIPPED input [-441..-440 of 741] (x3)
(Night: the same list, no ERR lines)

scrollers: [('Messages Y', 2)]
demo strokes: [('1', 916)]
selected bg: [(('day', 'rgb(239, 239, 238)'), 66), (('night', 'rgb(53, 53, 53)'), 66)]
library scrollers: []
foundations scrollers: []
```
The same list as after pages 03: screen-reader-only labels, carousel slides waiting off screen, the sideways Scroll Area demo. Strokes went from 888 to 916; I did not trace which new icons the audit counts, but all are 1px.

## Calls made and uncertain
- **Workbench, one prop.** The code panel's "Open in a new tab" linked to `/library/<slug>/preview`, which would 404 for a foundation (and the brief allows no new pages). Workbench and PieceView now take `previewHref` instead of `slug`; piece pages pass the same URL as before, foundation pages pass null and the button is hidden. That is the only change inside the workbench.
- **Code panel script.** /foundations has its own one-line copy of the Library's pre-paint script, so a closed code panel stays closed there too. Next.js layout files cannot export helpers, so it is copied, not shared.
- **Range value box.** "20 to 80" does not fit 44px, so a range's box grows (at least 44, 8px padding). The track gets shorter to make room.
- **Tag room.** A slider with a label gets the tag's room from the label row (16 + 12 = 28px); without a label it gets 28px of top padding. With a label, the tag can float over the label text when the thumb is near the left end, only while held.
- **Marks and keys.** With marks, arrow keys jump to the next mark rather than step by 1; otherwise a key press would be snapped straight back on release. Dragging is free and snaps to the nearest mark on release, with the pop.
- **Progress demo** renders a Slider too, so it now shows the new look, with a value box and the tag's top room. Its markup is untouched (out of scope).
- **Menubar and Context Menu code strings** in pieces.tsx still show `<MenubarShortcut>⌘N</MenubarShortcut>`-style text shortcuts. The scope guard allowed only the Menu and Slider code strings, so they are untouched; the demos themselves use one Kbd per key. Say if they should follow.
- **Display type.** The brief gives Display as 32/40 500. The landing headline today is 32/36 weight 400 (Homepage E's regular headline). The Type page shows the brief's spec; one of the two should change.
- **Overlay elevation.** The Dialog has no shadow, only `ring-1 ring-foreground/10` over a dimmed page, so the Overlay sample is that surface with no shadow. The dim itself (`bg-black/10` in dialog.tsx) is not drawn, to keep literal colours out of the page.
- **Dialogs in Night.** --popover changed to #2b2b2b in Night, so dialogs, popovers and hover cards (all on --popover) are a step lighter in Night too, as the table says they should be.
- **Motion page timings.** The fade timings in the Motion table are written in specimens.tsx; only the spring settings in its code panel are read live from slider.tsx.
- **Sidebar icons** for the twelve (shown on the active row) reuse existing iconmcp icons: Palette, Type, Button, Crop ratio, Horizontal rule, Circle dashed, Circle dot, Checkbox checked, Grid view, Layers, Slider, Moon. No new icons were vendored.

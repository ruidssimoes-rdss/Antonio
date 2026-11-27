# Report: Pages 02, picks and the 27 Nov audit fixes

Branch `piece-pages`. Start head de2de43 (as expected). Work commit 0a0991d "Pages 02: picks and audit fixes". Nothing pushed, deployed or merged.

## Recon
- Tree was clean apart from this brief.
- Pressed and selected: toggle.tsx used `aria-pressed:bg-muted data-[state=on]:bg-muted`, the same fill as hover. toggle-group.tsx sets no fill of its own and takes Toggle's classes, so it needed no change. The Library sidebar current row used `bg-muted`. The header dock and the workbench width and code toggles are Toggle Group and Toggle, so they inherit.
- Tooltip: a dark `bg-foreground` pill with Base UI's `Tooltip.Arrow` drawn as a rotated 10px square, `sideOffset` 4.
- Scrolling chrome: the sidebar `aside` (native, thin bar), the preview body (native), the code panel `pre` (native, sideways too), and the window on /foundations and /library.
- Workbench height: a fixed `lg:h-[640px]` on the workbench box.
- Figma: the MCP needed a permission that this session did not have, so everything was built from the brief alone.

## Hydration error (React 418 in Night)
- Warning: "Hydration failed because the server rendered HTML didn't match the client". The element that differed was the preview toolbar's theme button in `PreviewBar`: server `aria-label="Preview in Night"` with MoonIcon, client `aria-label="Preview in Day"` with SunIcon.
- Cause: workbench.tsx worked out `dark` from `resolvedTheme` during render. The server does not know the theme, so it rendered Day.
- Fix: `dark = previewDark ?? (mounted && resolvedTheme === "dark")`, using the existing `useSyncExternalStore` mounted flag. The button follows the theme after mount. The Night console is now clean on /library/button, /library and /foundations, and the audit shows no ERR lines on any page.
- Also seen, dev server only: Next's "instant-shell-url-data" notice for `/library/[slug]` (params read outside Suspense). It does not appear in production and I left it alone.

## Files changed
- src/app/globals.css: the tokens `--selected`, `--tooltip`, `--tooltip-foreground`, `--tooltip-border` and `--track` in `:root` and `.dark` with `@theme` entries, an updated comment block, the html scrollbar hidden site wide, and `.icon * { vector-effect: non-scaling-stroke }`.
- src/components/icons.tsx: in the Icon helper only, `strokeWidth` 1 and an `icon` class on every svg.
- src/components/ui/tooltip.tsx: TooltipContent rebuilt with the beak and the `hint` form.
- src/components/ui/scroll-progress.tsx (new): `ScrollProgress` and `PageScrollProgress`.
- src/components/ui/toggle.tsx, calendar.tsx, navigation-menu.tsx, questionnaire.tsx, table.tsx: `bg-selected`.
- src/components/ui/progress.tsx, slider.tsx, skeleton.tsx: `bg-track`.
- src/components/site-header-bar.tsx: hint tooltips on the dock; strokeWidth override removed.
- src/components/theme-toggle.tsx, piece-search.tsx: strokeWidth overrides removed. Both are chrome icons, which item 6 covers.
- src/app/library/workbench.tsx: fitted height, ScrollProgress in the preview and code bodies, soft-wrapped code, hydration fix, strokeWidth override removed.
- src/app/library/shell.tsx: sidebar in ScrollProgress; main bottom padding 24 from lg.
- src/app/library/sidebar.tsx: current row `bg-selected`.
- src/app/library/page.tsx and src/app/foundations/page.tsx: PageScrollProgress. Foundations also gets the colour table quick fix.
- src/app/library/pieces.tsx: the Scroll Progress entry, plus updated code samples for Tooltip, Resizable, Carousel and Nav item.
- Demos: carousel, resizable, input, nav-item, tooltip, and the new scroll-progress.
- CHANGELOG.md: one line.

## bg-muted that became bg-selected
- toggle.tsx: `aria-pressed` and `data-[state=on]`. This covers Toggle Group, the header dock, and the workbench width and code toggles.
- app/library/sidebar.tsx: the current row, which also keeps the selected fill on hover.
- app/library/demos/nav-item.tsx, and its code in pieces.tsx: the current item.
- calendar.tsx: range start, range end and range middle bands, and today.
- table.tsx: `data-[state=selected]` rows.
- questionnaire.tsx: the checked choice.
- navigation-menu.tsx: `data-active` links, which were `bg-muted/50` (weaker than hover) and are now `bg-selected`, also on hover and focus.
- Left as `bg-muted` because it means a quiet surface, hover or a highlight: command `data-selected` (the keyboard cursor, same as hover in other menus), button and menubar `aria-expanded`, tabs list track, avatar, kbd, card title pill, code-block lines, Foundations samples. The shadcn Sidebar uses its own `sidebar-accent` token and was not touched.

## How each pick was built
- **Selected A:** Day is #efefee against the #f8f8f7 hover. Night is #353535 against the #2b2b2b hover. Measured: the sidebar's current row shows rgb(239,239,238) in Day and rgb(53,53,53) in Night.
- **Tooltip B and C:** a bordered surface, 5/10 padding, rounded-lg, `shadow-2xs` in Day and none in Night, `sideOffset` 9. The beak is the given SVG in a Base UI Arrow, sized 22 by 8 (8 by 22 for left and right), with the svg turned by `data-side`. It sits 1.75px onto the tooltip edge, so its outline lines up with the 1px border and its fill covers the border where it opens. At 4x zoom there is no seam, and all four sides check out in Night. The hint form has a weight 500 title, the hint in muted text, 7/10 padding, no beak and `sideOffset` 6. It is used on the dock (Library, Foundations), and the Tooltip demo has a "With a hint" row. Kbd inside a tooltip used to turn into `text-background`, which would vanish on the light surface, so the tooltip now forces Kbd back to its own muted look.
- **Scroll Progress:** 30 ticks on a 13px pitch, or as many as fit with 20px clear. Rest ticks are 7px in `muted-foreground` at 60%; the current tick is 14px in `foreground`, right aligned. The ticks start hidden. They fade in over 150ms on scroll or pointer enter, and fade out over 300ms once the pointer has left and the last scroll is 800ms old. With reduced motion there is no fade. The 64px edge masks follow scroll position and switch off when the content fits.
- **Workbench A:** `lg:h-[max(640px,calc(100dvh-208px))]`. The 208 is the 56 top bar, 40 top padding, 16 title and 28 gap above, plus the 28 gap, 16 Previous and Next row and 24 bottom padding below. The main column's bottom padding is 24 from lg, as the brief says. Below lg nothing changes.

## Audit summary (after the final build)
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
demo strokes: [('1', 498)]
selected bg: [(('day', 'rgb(239, 239, 238)'), 66), (('night', 'rgb(53, 53, 53)'), 66)]
library scrollers: []
foundations scrollers: []
```
- No TALL entries: every tall demo now scrolls inside the preview's ScrollProgress.
- The CLIPPED inputs and TEXTCUT spans are the known screen-reader-only false positives. Breadcrumb "More", Message Scroller "Scroll to end" and Sidebar "Toggle Sidebar" are screen-reader-only labels too, though not on the brief's list.
- Carousel CLIPPED: these are slides waiting off screen inside the carousel. That is how a carousel works, and the screenshot shows two whole cards with no clipped edges.
- Scroll Area CLIPPED: the figures inside the stock horizontal Scroll Area demo, which scrolls sideways by design.
- The `Messages Y` scroller is the stock Message Scroller inside its own demo, not site chrome. There are no native scrollers in the chrome, on /library or on /foundations.
- All 498 icon strokes are 1.

## Checks
- `npx tsc --noEmit`: clean. `npm run build`: clean.
- `npx eslint src`: only the two known errors (carousel.tsx, use-mobile.ts). `npm run lint` without a path also scans `screenshots/render/` (gitignored landing render scripts) and reports 65 more errors there. None of those files were touched; you may want `screenshots/` added to the eslint ignores.
- Workbench height: 872 at 1920 x 1080. At 1440 x 900 it is 692, not the 640 the checklist expects, because the brief's own formula gives 900 - 208 = 692. It reaches 640 at 848 tall and below. The formula wins here; one of the two needs your call.
- Icon strokes measure `1px non-scaling-stroke` at 12, 14, 16 and 24px.
- Selected is visibly stronger than hover in both themes (values above).
- The /foundations colour table: full width under its intro, the Used for column 318 wide at the 1000 content width, and no element scrolls sideways.

## Screenshots (screenshots/, 1920 x 1080 unless named)
- pages02-calendar-day.png, pages02-calendar-night.png, pages02-calendar-1440x900.png
- pages02-calendar-scrolling.png (mid scroll at 70 of 148px, current tick 14 of 30, ticks showing), pages02-calendar-rest.png (1.5s later: ticks gone, top and bottom fades)
- pages02-sidebar-scrolling.png
- pages02-tooltip-hint-day.png, pages02-tooltip-hint-night.png (dock Foundations hint)
- pages02-tooltip-preview-day.png, pages02-tooltip-preview-night.png ("Preview in Night"; in Night the preview was switched to Day first, so the button reads "Preview in Night")
- pages02-tooltip-demo-night.png
- pages02-toggle-day.png, pages02-toggle-night.png, pages02-toggle-group-day.png, pages02-toggle-group-night.png
- pages02-carousel.png, pages02-resizable.png, pages02-input.png, pages02-nav-item.png, pages02-progress.png, pages02-slider.png, pages02-skeleton.png
- pages02-scroll-progress.png
- pages02-foundations.png

`screenshots/` is gitignored, so these are on disk only. All were taken after the final build. In Night the beak is low contrast at 1x against the workbench edge, but it is there and flush when zoomed in.

## Calls made, skipped or uncertain
- **ScrollProgress className:** it goes on an outer box, not on the scroll container itself, because the ticks need a box that does not scroll with the content. The scroll container inside fills that box. Padding goes on the content inside. The brief wanted className on the scroll container.
- **Edge fade:** shown whenever content runs past an edge, not only at rest, so the content does not jump when the pointer enters. The at-rest look matches the brief.
- **PageScrollProgress:** shows on scroll only. The whole window is the area, so "pointer enters" would keep the ticks on all the time.
- **Faint text token:** there is none in the theme, so rest ticks use `muted-foreground` at 60%.
- **Scroll Progress icon:** it uses MouseScrollIcon as the brief says, which Scroll Area already uses, so the two share an icon.
- **Beak fill:** the SVG fills had to be classes (`fill-tooltip`, `fill-tooltip-border`). `fill="var(--tooltip)"` as an attribute draws nothing.
- **Pieces order:** the list is alphabetical apart from Nav item at the end (existing). Scroll Progress sits after Scroll Area.
- **Piece count:** the overview already uses `pieces.length` (now 65). Demo sample copy such as "All 63 pieces" is example text, so I left it. The overview still says "stock shadcn", although Nav item and Scroll Progress are not shadcn pieces. I left it because the overview is yours to redesign.
- **New tokens on /foundations:** the colour table does not list them yet; that waits for the page redesign.
- **Firefox date field:** the hidden picker icon uses the `::-webkit-calendar-picker-indicator` pseudo element, so Firefox still shows its own icon.

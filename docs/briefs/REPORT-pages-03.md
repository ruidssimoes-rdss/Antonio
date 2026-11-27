# Report: Pages 03, Library overview, graded ticks, Night ceiling

Branch `piece-pages`. Start head 976aeb0 (as expected). Work commit 201f3e8 "Pages 03: Library, graded ticks, Night ceiling". Nothing pushed, deployed or merged.

## Recon
- Tree was clean apart from this brief.
- /library files: `layout.tsx` (pre-paint code panel script, sidebar links, LibraryShell), `page.tsx` (the overview), `shell.tsx`, `sidebar.tsx`, `workbench.tsx`, `piece-view.tsx`, `pieces.tsx`, `[slug]/` and `demos/`. The overview rendered a "Library" heading, the "{n} pieces, stock shadcn..." line and a three-column grid of name and description, 1000px wide, with PageScrollProgress.
- The overview did not use the sidebar: LibraryShell only wraps piece pages and passes the overview straight through.
- pieces.tsx: a `Piece[]` of `{ slug, name, icon, description, Demo, code, use }`, alphabetical with Nav item last. 64 pieces, all on the brief's list, so nothing needed placing. (The pages-02 report said 65; that was a miscount.)
- Ticks: one `Ticks` component, current tick `w-3.5 bg-foreground`, the rest `w-[7px] bg-muted-foreground/60`.
- `antonio:code-panel`: an inline script in the Library layout sets `<html data-code-panel="closed">` before paint; CSS hides the panel from that attribute (`in-data-[code-panel=closed]:hidden`); the workbench reads and writes it through `useSyncExternalStore`, seeding the attribute from localStorage if the script has not run.
- Night tokens lighter than #e2e2e1, all #f8f8f7: `--foreground` (text), `--card-foreground`, `--popover-foreground`, `--primary` (Primary button fill), `--secondary-foreground`, `--accent-foreground`, `--ring` (keyboard outline), `--chart-1` (first chart series), `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-accent-foreground`, `--sidebar-ring`, `--tooltip-foreground`. Also `--halo`, the field focus halo, which is #f8f8f7 at 9%.
- Figma: the MCP asked for a permission this session did not have, so everything was built from the brief alone.

## Files changed
- src/app/globals.css: the Night ceiling and its comment line.
- CLAUDE.md: one rule line.
- src/components/ui/scroll-progress.tsx: graded ticks.
- src/components/icons.tsx: ListViewIcon, GridViewIcon, FilterLinesIcon.
- src/app/library/pieces.tsx: `group` on every piece, plus an exported `groups` list in menu order and a `Group` type.
- src/app/library/page.tsx: rebuilt; sorts A to Z and passes names, groups and icons to the overview.
- src/app/library/overview.tsx (new): view switch, type filter, list and grid views.
- src/app/library/layout.tsx: a second pre-paint script for `antonio:library-view`.
- eslint.config.mjs: `screenshots/**` in the ignores (lint was still scanning it).
- CHANGELOG.md: one line.

## Night tokens changed (old to new)
| Token | Old | New |
|---|---|---|
| --foreground | #f8f8f7 | #e2e2e1 |
| --card-foreground | #f8f8f7 | #e2e2e1 |
| --popover-foreground | #f8f8f7 | #e2e2e1 |
| --primary | #f8f8f7 | #e2e2e1 |
| --secondary-foreground | #f8f8f7 | #e2e2e1 |
| --accent-foreground | #f8f8f7 | #e2e2e1 |
| --ring | #f8f8f7 | #e2e2e1 |
| --halo | rgb(248 248 247 / 9%) | rgb(226 226 225 / 9%) |
| --chart-1 | #f8f8f7 | #e2e2e1 |
| --sidebar-foreground | #f8f8f7 | #e2e2e1 |
| --sidebar-primary | #f8f8f7 | #e2e2e1 |
| --sidebar-accent-foreground | #f8f8f7 | #e2e2e1 |
| --sidebar-ring | #f8f8f7 | #e2e2e1 |
| --tooltip-foreground | #f8f8f7 | #e2e2e1 |

Dark tokens (backgrounds, `--primary-foreground` and the rest) are unchanged.

## Group counts (from the open menu)
All Types 64, Actions 5, Inputs 15, Overlays 12, Navigation 6, Display 15, Feedback 5, Conversation 3, Layout 3. All match 1.4.

## How the overview is built
- No sidebar. Content 1280 wide centred in the window (x 320 at 1920), 40px below the top bar, PageScrollProgress kept. The sidebar's Overview link is unchanged.
- Title row: "Library" text-sm 500; the view switch is a 28 tall bordered box like the dock (border, rounded-lg, 2px padding, 2px gap) with two 24 by 22 rounded-md buttons, 16px icons, Tooltips "List" and "Grid", aria-pressed. Active fill measured rgb(239, 239, 238), Day `bg-selected`.
- Filter row 12px below: 28 tall, rounded-lg, `bg-accent`, 10px left padding, the label then a 24 by 22 slot with FilterLinesIcon. Opens the dropdown Menu with radio items and counts in muted text. The label follows the choice ("Inputs" measured).
- List: six columns of 208px with 6px gaps, 30px rows with 10px gaps, 11 rows for 64. Column-major through `grid-flow-col` with the row count worked out from the item count for each width. First column: Accordion, Alert, Alert Dialog, Aspect Ratio, Attachment, Avatar, Badge, Breadcrumb, Bubble, Button, Button Group. Hover and focus: `bg-muted` and the 14px arrow 10px from the right.
- Grid: five columns, 20px column gap, 32px row gap, 150 tall plates, 12px corners, `bg-accent`, 28px icon, name 10px below in weight 500. Hover and focus: a 1px inset ring in foreground at 15% (the plate stays 150 tall) and the arrow at the end of the name row.
- Below 1024: three columns in both; below 640: two. Measured at 1000, 700 and 500 wide, no sideways scroll.
- No flash: every visual of the choice (which view shows, which segment is filled) is styled from `<html data-library-view>`, which the layout script sets before paint. Proof: after choosing Grid I reloaded with the app's JavaScript blocked. The page still showed Grid, the list hidden and the Grid segment filled (pages03-grid-reload-before-js.png).

## Checks
- `npx tsc --noEmit`: clean. `npm run build`: clean. `npm run lint`: only the two known stock errors (carousel.tsx, use-mobile.ts), after adding `screenshots/**` to the ignores.
- Server restarted on 3210 after `rm -rf .next/cache` and a fresh build.
- Ticks on Calendar mid scroll: 7 ... 7, 10, 14, 10, 7 ... 7 (30 ticks). The page ticks on /library show the same peak.
- Night ceiling: no computed text or background lighter than rgb(226, 226, 225) on /library, /library/message or /library/button in Night. Night Primary button: fill rgb(226, 226, 225), text rgb(31, 31, 30). On /foundations, every brighter value sits inside a `.light` Day sample.
- Foundations updates by itself: its Night column reads #e2e2e1 for the changed tokens. The two #f8f8f7 left on the page are Day values (Muted and Sidebar).
- grep: none of #f8f8f7, #fcfcfb, #f5f5f4, #efefee is left in the `.dark` block. They still appear in the scale comment and the Day block, as they should.

## Screenshots (screenshots/, 1920 x 1080 unless named)
- pages03-list-day.png, pages03-list-night.png, pages03-list-hover-input.png, pages03-list-1440x900.png
- pages03-grid-day.png, pages03-grid-night.png, pages03-grid-hover-input.png
- pages03-filter-menu.png, pages03-list-inputs.png
- pages03-grid-reload-before-js.png (reload with app JS blocked), pages03-grid-reload.png (normal reload)
- pages03-calendar-ticks.png (cropped to the stage ticks)
- pages03-message-night.png, pages03-foundations-night.png

The script is screenshots/pages03.py. `screenshots/` is gitignored, so these are on disk only.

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
demo strokes: [('1', 888)]
selected bg: [(('day', 'rgb(239, 239, 238)'), 66), (('night', 'rgb(53, 53, 53)'), 66)]
library scrollers: []
foundations scrollers: []
```
The list is the same as after pages 02: screen-reader-only labels, carousel slides waiting off screen and the sideways Scroll Area demo. Demo strokes went from 498 to 888 because the audit's /library entry now counts the 64 piece icons on the overview; all strokes are 1.

## Calls made and uncertain
- **Filter button hover:** `bg-muted` would make the button lighter in Day (muted #f8f8f7 is lighter than accent #f5f5f4) and change nothing in Night (both #2b2b2b). So it uses the Secondary button's hover recipe instead: the fill mixed with 5% foreground. It keeps that fill while the menu is open. Say if you meant plain `bg-muted`.
- **Filter button right edge:** the brief gives the 24 by 22 slot but no right padding. I used 3px, so the slot sits centred in the 28px height. There is no gap between the label and the slot; the 16px icon in the 24px slot leaves 4px.
- **View switch:** plain buttons styled like the dock, not ToggleGroup. A ToggleGroup's pressed fill comes from React state, which only exists after the JavaScript loads, so Grid would show the List segment filled for a moment. Styling from the html attribute avoids that.
- **--halo:** not named in the brief, but its colour was #f8f8f7, so I brought it to #e2e2e1 and kept the 9%.
- **--chart-1** is now #e2e2e1, close to `--chart-2` #d9d9d8 in Night. The first two chart series are harder to tell apart; you may want chart-2 a step darker.
- **Outside the token block:** the stock Slider thumb in ui/slider.tsx is `bg-white`, which is brighter than 300 in Night. The ui components were out of scope, so it is untouched. Bringing it to a token is a one-line change; your call.
- **Icons in Night:** the plate icons are in the text token, so they now top out at 300 like the text.

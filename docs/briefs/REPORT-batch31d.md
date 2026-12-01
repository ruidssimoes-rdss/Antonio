PASSED

# Batch 31d: Night canvas, search with a preview and a blur, the other theme preview removed, demo names

Branch batch-31, worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Port 3410, production build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, server left running. Nothing pushed, merged or sent to a remote. `git diff --stat main -- src/components/ui` prints nothing.

## What changed

- Night: the panel is now the page's colour, like Day. Cards and borders show on it again.
- The moon and sun button on piece pages is gone. Switch the whole site with the control in the sidebar's foot.
- Search: 640 wide, the list at the left, a preview of the highlighted row at the right (its index picture, name and section). The first row is lit when it opens. Names that start with what you typed come first, and the typed letters are in medium weight. No icons on rows, no footer. The page behind dims and now blurs a little.
- Foundations Focus: the names are now "Typing in a field", "Reached by keyboard", "After a click".

## Checklist for Rui

1. Night canvas: http://localhost:3410/library/card in Night. Look at: the panel is the same colour as the sidebar, the card borders show. Shot: card-1440-night.png
2. Day unchanged: http://localhost:3410/library/card in Day. Look at: white panel, as before. Shot: card-1440-day.png
3. No theme button: http://localhost:3410/library/card. Look at: the toolbar has the widths and Code only, centred. Shot: card-1440-day.png
4. Library index in Night: http://localhost:3410/library. Look at: tiles on the page's colour. Shot: library-1440-night.png
5. Search open: http://localhost:3410/library/card, press Cmd+K. Look at: Library overview lit, its icon in the preview, the page blurred and dimmed. Shot: search-open-1440-day.png
6. Search "ca": http://localhost:3410/library/card, Cmd+K, type "ca", Arrow Down. Look at: Calendar, Card, Carousel first; Card's picture in the preview; "This page" on Card. Shot: search-ca-card-1440-day.png
7. Nothing found: http://localhost:3410/library/card, Cmd+K, type "zzz". Look at: "Nothing matches that." and an empty preview. Shot: search-nothing-1440-day.png
8. Folded: http://localhost:3410/library/card, Cmd+B then Cmd+K. Look at: results still centred under the bar. Shot: search-folded-1440-day.png
9. Focus names: http://localhost:3410/foundations/focus. Look at: the three new names, each on one line. Shot: foundations-focus-1440-day.png
10. App Shell unchanged: http://localhost:3410/library/app-shell in Night. Look at: the demo's panel keeps its lighter grey. Shot: app-shell-1440-night.png
11. Long demo names: see the list below and pick which to shorten.

Shots: screenshots/batch31d/shots, 32 files (8 views at 1440 by 900 and 1920 by 1080, Day and Night). Raw outputs beside them: measure.txt, names.txt, routes.txt, check-merge.txt.

## Recon

- Read CLAUDE.md, REPORT-batch31c.md, site-shell, top-search, piece-search, Workbench, PieceView, overview, miniatures, Row, the Foundations specimens, the Motion stage, the four index pages, and the Night tokens and the `.dark [data-slot="app-shell-panel"]` rule.
- `data-slot="app-shell-panel"` on the site was read in two places: that CSS rule, and BlockBackdrop in workbench.tsx (`closest`). Nothing in scripts or tests read it.
- `bg-sheet` in site code: only the site panel. (miniatures.tsx's App Shell miniature also uses it; it draws App Shell, so it stays.)
- "Preview in Night / Day": only Workbench and blocks/stage.tsx. Foundations and Motion stages have none. Block pages keep theirs (blocks/stage.tsx not touched).
- Row has no place for a hint, so the old Focus wording is dropped, not moved.
- Nothing contradicted the brief.

## Measurements

4. Panel against body, 1440 (computed backgrounds):
- Night: /library/card, /library, /foundations/focus, /motion/springs, /blocks, /library/app-shell: panel rgb(31, 31, 30), body rgb(31, 31, 30). Before this batch the panel was rgb(53, 53, 53).
- Night card border on /library/card: rgb(53, 53, 53) on the panel's rgb(31, 31, 30).
- Day, the same pages: panel rgb(255, 255, 255), body rgb(255, 255, 255), as in 31c.

5. App Shell demo in Night: its panels still compute rgb(53, 53, 53) with `--border` #40403f (antonio 875), so the shared rule still applies inside App Shell. Blocks: 88 shots match their baselines (check:merge).

6. /library/card: 0 elements labelled "Preview in Night" or "Preview in Day", Day and Night. Toolbar centre 860, page centre 860 at 1440; 1100 and 1100 at 1920. Demo left edges: all 7 at 580 at 1440 (31c: 580), all 7 at 820 at 1920.

7. `grep -rn "previewDark\|BlockBackdrop" src` prints nothing.

8. Search on /library/card, Day and Night the same:
- 1440 expanded: results top 87, bar bottom 81 (6 under); centres 860 and 860; width 640.
- 1440 folded: top 87 under 81; centres 746 and 746.
- 1920 expanded: top 87 under 81; centres 1100 and 1100. Folded: 986 and 986.
- "ca": Calendar (lit), Card (This page), Carousel, Hover Card, Stat Card, Truncate. Arrow Down to Card: the preview shows Card's Library miniature, "Card", "Library"; "This page" still on its row.
- "zzz": "Nothing matches that.", 0 rows, preview column empty and still 248 wide.
- Esc: focus back on Code (where Cmd+K was pressed); scrims back to none.
- Also checked: "pricing" shows the Pricing block's frame, "focus" the Focus drawing, "springs" the Springs drawing.

9. Scrim backdrop filter, both layers: closed `none | none`; open `blur(4px) | blur(4px)`, every size, theme and fold. 4px is Tailwind's smallest step (`backdrop-blur-xs`), the same as the Dialog's backdrop.

10. JS loaded by /library/card at first load, no search opened (all script bytes, uncompressed): before 2,532,712, after 2,532,443. The pieces' miniatures and the blocks' frames load only when search first opens. The Foundations and Motion drawings come in the page's markup instead (see below); /library/card's HTML is now 272,164 bytes (28,562 gzipped). I did not take the HTML size before this batch.

11. /foundations/focus at 1440: "Typing in a field", "Reached by keyboard", "After a click", one line each.

Other checks:
1. `git diff --stat main -- src/components/ui` prints nothing. blocks/stage.tsx, tests/blocks, the landing and /credits unchanged. globals.css not touched.
2. `npm run check:merge -- 3410` on a cleared `.next`: lint and rules, build, type check, blocks visual check (88 shots match), all clean.
3. Route scan: 427 addresses (from the prerender manifest plus every section slug and preview) answer 200; /nope, /library/nope, /blocks/nope, /foundations/nope, /motion/nope answer 404; 278 pages loaded in Day and again in Night with no console errors. 31c listed 428 and 279; the one difference is how I built the list, no route was removed or renamed.

## Where the preview's pictures come from

- Pieces: the same miniature as the Library grid tile (miniatures.tsx, new `PieceMiniature` export), at rest. It never wakes in search.
- Blocks: the same scaled frame as the Blocks index tile (blocks/overview.tsx, `BlockMiniature` now exported). It fades in when its frame is ready, as on the index.
- Foundations and Motion: the same still drawing as their index tile (`Art`). foundations/art.tsx reads the theme from disk at build time, so it cannot go to the browser as code. These are drawn on the server (src/components/search-art.tsx) and passed to the shell as markup.
- The five section pages, and any row with no picture: the section's icon from the sidebar rail.
- Loading: pieces and blocks sit in src/app/search-picture.tsx, loaded the first time search opens, so the miniatures (about 110 KB of source and every piece they draw) never weigh on a page's first load. Only the highlighted row's picture is drawn.

## Part 4: demo names longer than four words or wrapping past two lines at 1920

Three lines (the ones that most need a call):

| Page | Name | Size at 1920 |
| --- | --- | --- |
| /foundations/corners | Outer corner equals inner corner plus padding: 12 = 6 + 6 | 12 words, 3 lines |
| /library/action-bar | Pick rows to show the bar; close or Escape clears the selection | 12 words, 3 lines |
| /library/data-table | Resize, reorder, sort, filter, hide columns, select, page (kept between visits) | 11 words, 3 lines |
| /library/meter | Thresholds: warning from 75 percent, destructive from 90 | 8 words, 3 lines |
| /library/page-header | Top row, the app panel's first: where it sits, Search, the action | 12 words, 3 lines |
| /library/search-input | Expands: click or Tab to open, Escape or leave it empty to close | 13 words, 3 lines |
| /library/toolbar | Formatting: one Tab stop, arrow keys move between items | 9 words, 3 lines |
| /library/toolbar | Dock: the button under the pointer grows, keyboard focus too | 10 words, 3 lines |
| /motion/moving-highlight | Tabs: the indicator moves on a pick, hover glides across the strip | 12 words, 3 lines |

Longer than four words, two lines or fewer:

| Page | Name | Size at 1920 |
| --- | --- | --- |
| /foundations/size | Field with its label inside | 5 words, 1 lines |
| /library/accordion | One open at a time | 5 words, 1 lines |
| /library/animated-icon | Hover or focus a button | 5 words, 1 lines |
| /library/app-shell | Strip: sidebar on the page, one panel | 7 words, 2 lines |
| /library/app-shell | Full mark: an app's own lockup in the brand's place | 10 words, 2 lines |
| /library/app-shell | Docked panel: a lesson with Coach notes beside it | 9 words, 2 lines |
| /library/app-shell | Rail: icon sidebar that folds, right panel, takeover | 8 words, 2 lines |
| /library/autocomplete | Suggestions filter as typed, the match in weight 500 | 9 words, 2 lines |
| /library/autocomplete | First match highlighted, Enter fills it in | 7 words, 2 lines |
| /library/avatar | Group with an icon count | 5 words, 1 lines |
| /library/banner | Warning, with an action, dismissible | 5 words, 2 lines |
| /library/brand-mark | Default, 32: an App Shell's brand row | 7 words, 2 lines |
| /library/brand-mark | Large, 40: a screen that stands alone, like Sign in | 10 words, 2 lines |
| /library/breadcrumb | App top row: the section, then a view switcher | 9 words, 2 lines |
| /library/bubble | As a link or button | 5 words, 1 lines |
| /library/button-group | With text and an input | 5 words, 1 lines |
| /library/calendar | Today in cobalt, a lesson day picked | 7 words, 2 lines |
| /library/calendar | Single date, tag due Fri 4 Dec | 7 words, 2 lines |
| /library/calendar | Disabled days, no weekend reviews | 5 words, 2 lines |
| /library/card | Section, inside an app panel | 5 words, 1 lines |
| /library/chart | Heatmap, a year by week | 5 words, 1 lines |
| /library/chart | Heatmap, by weekday and hour | 5 words, 2 lines |
| /library/chart | Bar, lessons booked per month | 5 words, 2 lines |
| /library/confirm-popover | Delete from a row: focus lands on Cancel | 8 words, 2 lines |
| /library/context-meter | Ring in a toolbar, breakdown in the tooltip | 8 words, 2 lines |
| /library/copy-button | Icon only: ghost and outline | 5 words, 1 lines |
| /library/copy-button | Snippet: a one line command | 5 words, 2 lines |
| /library/data-table | Icons in the header row | 5 words, 1 lines |
| /library/date-picker | Disabled dates, weekdays from 1 Dec | 6 words, 2 lines |
| /library/empty | Box: the message in a box, the action at its width | 11 words, 2 lines |
| /library/empty | In an app panel: the icon, title, line and one action | 11 words, 2 lines |
| /library/error-state | Box: the message in a box, Try again at its width | 11 words, 2 lines |
| /library/file-upload | File list: uploaded, uploading, error | 5 words, 2 lines |
| /library/filter-bar | Active filters, add filter, Clear all | 6 words, 2 lines |
| /library/image-compare | Horizontal: the lesson photo, raw and graded | 7 words, 2 lines |
| /library/inline-edit | Title size, click or press Enter to edit | 8 words, 2 lines |
| /library/lightbox | Images and a PDF page, click to open | 8 words, 2 lines |
| /library/link | Quiet, in a list of links | 6 words, 1 lines |
| /library/link | External: opens a new tab | 5 words, 1 lines |
| /library/meter | Quota with label and value | 5 words, 1 lines |
| /library/nav-item | No icon, as in the Strip sidebar: Bookings active | 9 words, 2 lines |
| /library/nav-item | Leading icon, trailing count and text, nested items | 8 words, 2 lines |
| /library/navigation-menu | Menus, icons and a plain link | 6 words, 2 lines |
| /library/page-header | With breadcrumb, primary and secondary actions | 6 words, 2 lines |
| /library/page-header | Centred, heading a section of a site | 7 words, 2 lines |
| /library/pagination | With previous, next and a gap | 6 words, 2 lines |
| /library/progress | With a label and value | 5 words, 1 lines |
| /library/questionnaire | Several questions, one at a time | 6 words, 2 lines |
| /library/range-slider | Minimum gap of 2 hours | 5 words, 1 lines |
| /library/rating | Pick a rating, arrow keys move it | 7 words, 2 lines |
| /library/scroll-progress | Fits, so no ticks and no fade | 7 words, 1 lines |
| /library/sidebar | With header, menu and footer | 5 words, 2 lines |
| /library/sidebar | Folds to icons (Cmd B or the toggle) | 8 words, 2 lines |
| /library/stat-card | Tabs: one metric chosen, arrow keys move | 7 words, 2 lines |
| /library/stat-card | With a sparkline: up, and down where down is good | 10 words, 2 lines |
| /library/stat-card | Without a sparkline: down, and value only | 7 words, 2 lines |
| /library/status-dot | With a label: four status tones and neutral | 8 words, 2 lines |
| /library/status-dot | Dot only, named for screen readers | 6 words, 2 lines |
| /library/stepper | Horizontal, with an error step | 5 words, 2 lines |
| /library/tags-input | Type and press Enter, Backspace removes the last | 8 words, 2 lines |
| /library/text | A line under a form, with a Link | 8 words, 2 lines |
| /library/text | A message after an action | 5 words, 1 lines |
| /library/textarea | Fixed: holds its height, drag the corner to resize | 9 words, 2 lines |
| /library/textarea | Auto grow: grows to 160px, then scrolls | 7 words, 2 lines |
| /library/toast | Stack: hover or focus it to fan out | 8 words, 2 lines |
| /library/truncate | Three lines, Show more and Show less | 7 words, 2 lines |
| /library/truncate | Short text, nothing to show | 5 words, 1 lines |
| /library/truncate | One line, full text in a Tooltip | 7 words, 2 lines |
| /motion/animated-icons | Header tab icons, 14px, in a dock like the header's | 10 words, 2 lines |
| /motion/animated-icons | Copy Button: copy to capture | 5 words, 2 lines |
| /motion/day-and-night | The header's Day and Night button | 6 words, 2 lines |
| /motion/moving-highlight | Nav list: hover glides down the rows | 7 words, 2 lines |
| /motion/moving-highlight | Menu: move along the rows | 5 words, 1 lines |
| /motion/overlay-entrances | Popups grow from their trigger | 5 words, 2 lines |
| /motion/overlay-entrances | Toasts pour out of the corner | 6 words, 2 lines |
| /motion/reduced-motion | Switch: squish, or a plain move | 6 words, 2 lines |
| /motion/reduced-motion | Select: grows, or a fade | 5 words, 1 lines |
| /motion/reduced-motion | Moving highlight: glides, or jumps | 5 words, 2 lines |
| /motion/reduced-motion | Page slide: slides, or fades | 5 words, 1 lines |
| /motion/springs | Slider: hold the thumb, drag past the end | 8 words, 2 lines |

## Calls I made

1. The quiet line under the preview's name: the site section (Library, Blocks, Foundations, Motion), and "Section" for the five section pages. Other option: the group heading (Pieces, Pages).
2. The tile: muted fill with a border. In Night the muted fill equals the popup's, so only the border shows. Other option: the index tiles' accent fill (same value in Night).
3. To light the first row when search opens empty, the bar sends its own Arrow Down once the rows are in. Combobox only lights the first row while filtering, and changing that would mean a piece change. Other option: no row lit until you type.
4. Filtering is now done by the site (accents and case ignored, matched on the name and its section word, as before) and handed to Combobox as its filtered items, so the "starts with" order is possible. Other option: keep Combobox's own filter and lose the order.
5. The Preview landmark (`section aria-label="Preview"`) is kept. It dates from the first Workbench, not from the theme preview, and it does not move anything. Other option: drop it.
6. The results' cap (the panel less its padding) is worked out from the window, sidebar and gap in the width class, since the popup lives outside the panel. Other option: measure the panel in script.
7. The blur sits on the two existing scrim layers and moves with their fade (opacity and backdrop filter on the quick duration, even curve; reduced motion at once). Other option: blur only the panel's layer.

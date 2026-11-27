# Report: Batch 01, Part 3 (data and display, 8 pieces)

Branch `batch-01`, continuing from Part 2. One commit at the end. Nothing merged, pushed or deployed; no remotes touched.

## What was built
All 8 are in the Display group, in A to Z order in the Library list, the sidebar and Cmd K. Each has a file in src/components/ui/, a demo, and an entry in pieces.tsx with a code sample that matches the demo.

| Piece | Source | What the demo shows |
|---|---|---|
| Data Table | shadcn Data Table recipe on @tanstack/react-table and António's Table | sorting (Piece, Owner, Tokens), a filter on Piece with Search Input, row selection with Checkbox (select all for the page, partial state), a Columns menu, Previous and Next with "Page 1 of 3", a row actions menu (Rename, Copy name, Delete), an empty state with Empty when nothing matches, and a second table with no rows |
| Description List | composed, dl markup | vertical and two column layouts, a copyable value, a value with a Badge |
| Diff | composed | inline and side by side word diff, value changes (old struck through, new beside it) |
| Lightbox | Base UI Dialog | three images and a PDF page from thumbnails, caption, "1 of 4", Previous and Next, arrow keys, Escape closes |
| Stat Card | Card (and Chart for the sparkline) | label, value in tabular figures, up and down changes with the status colour on the change only, sparkline, no sparkline, value only |
| Timeline | composed list | activity feed with Avatar, action and time, status changes with a status dot in each tone, grouped by Today and Yesterday |
| Tree View | Base UI Collapsible rows on the ARIA tree pattern | nested folders and files, open and close, a selected row, hover, arrows, Home and End, icons |
| Truncate | composed, with Tooltip | three line clamp with Show more and Show less, short text with no button, single line cut with the full text in a Tooltip |

## Dependency
- `@tanstack/react-table` added, as the brief allows. npm installed **v9.3.1**, the current release. Its API differs from the v8 code in the shadcn recipe (`useTable` with a features list instead of `useReactTable` with row model getters), so Data Table is the recipe's shape written for v9, following the docs bundled in the package. Nothing else was added.

## Changed outside the new pieces
- **Checkbox (fix).** It had no look for a partly picked set: Base UI's indeterminate state showed a bare tick on an empty box. Now it shows a minus on the same filled box as checked. Data Table's select all uses it. Checked boxes look as before.

## Calls I made (overrule any)
- **Data Table first sort:** numbers sort high to low on the first click, text A to Z (TanStack's default). A third click clears the sort.
- **Data Table body holds five rows' height**, so filtering down to fewer rows does not move the pager. The outer box is a 12px card corner with a 1px ring, like Card.
- **Data Table pager** is two outline icon buttons with "Page 1 of 3", not the Pagination piece's numbered links, as the shadcn recipe does. The selection count ("2 of 15 rows selected") sits on the left.
- **Data Table badges:** Built uses the default (dark) Badge, In review secondary, Draft outline, as in the Table demo.
- **Column names in the menu** come from a `meta.label` on each column (v9's typed column meta), since sortable headers are buttons, not text.
- **Description List "two columns"** means a label column and a value column (label left, value right). If it was meant as pairs laid out in two columns, that is a quick change. No lines between rows (rule: no one-sided borders); spacing separates them.
- **Copy in Description List** is a small ghost icon button that turns to a tick for 1.5 seconds, with a hidden "copied" message for screen readers. Part 4's Copy Button can replace it.
- **Diff colours:** removed words get a destructive tint and a line through; added words a success tint. The text itself stays foreground so it reads in both themes. Word level only, no line numbers.
- **Diff value change** has no arrow between old and new, just a gap, as the brief says "beside it".
- **Lightbox look:** the whole window, on the background at 90 percent with a light blur, not a box. Count top left, Close top right, Previous and Next at the sides, title and caption under the item. Focus starts on Close. The set wraps from the last item to the first. Switching items fades the new one in.
- **Lightbox images are drawn** (hills from the chart greys) because the repo has no images and public/ is outside this part's scope. The PDF page is a drawn page on the card colour. A real use passes an `img`.
- **Stat Card change:** up is success and down is destructive, unless `good: "down"` says a fall is good news (Open issues). The arrow and number take the colour, the caption stays muted. The sparkline is a single grey line (chart 3), no axis, no animation.
- **Stat Card value** uses Tailwind's text-2xl at weight 500. António has no number size of its own yet.
- **Timeline status dot** is an 8px dot inside Timeline (`TimelineDot`), on the status tokens. Status Dot is a Part 4 piece; when it lands, Timeline can use it.
- **Timeline connector:** a 1px line in the border colour joins the marks of one day. Times sit at the end of each line, muted.
- **Tree View folders use BoxIcon** (no folder icon vendored, see Icon swaps). A click picks a row and opens or closes a folder. The chevron turns in 150ms; reduced motion turns that off. Folders open at once, with no height animation.
- **Tree View focus outline** is drawn on the row, not the whole item, so an open folder's outline does not wrap its children.
- **Truncate:** the Show more button shows only when the text is longer than the lines given. Paragraph line height is 20px (text-sm's own 16px is tight for running text). A cut single line joins the Tab order so the keyboard can reach its Tooltip; a line that fits does not.

## Checks
- `npx tsc --noEmit` clean. `npm run build` clean, from a deleted .next. eslint clean on every file changed.
- 8 new pages: 200 in Day and Night, no console or page errors (32 loads, screenshots/batch01/part3/shoot.py).
- Keyboard pass (screenshots/batch01/part3/keys.py), all passing:
  - **Data Table:** typing "ta" leaves 3 rows; "zzz" shows "No piece matches"; Escape clears. Tab to Columns, Enter opens it, Space hides Owner, Escape returns focus to Columns. Space on select all gives "5 of 15 rows selected". Enter on the Piece header sorts (aria-sort set). Picking one row makes select all "mixed". The actions menu opens with Enter and Escape returns focus. Next page gives "Page 2 of 3". Tab moves on.
  - **Description List:** Enter on the copy button puts `--control-edge` on the clipboard and announces it.
  - **Tree View:** one row in the Tab order, starting on the selected one. Home, End, Up, Right (opens docs), Right (into its first file), Enter (picks it), Left (to docs), Left (closes docs). The outline shows on the row. Tab moves on.
  - **Lightbox:** Enter opens it on the right item with focus on Close. Right and Left step, Left wraps to the PDF page. Escape closes and focus returns to the thumbnail.
  - **Truncate:** Show more and Show less toggle aria-expanded and keep focus. Tab reaches the cut line and its Tooltip opens; the line that fits is skipped. (The pass first caught Show less dropping focus; fixed.)
- Night: every colour is a token. The brightest Night colour used is the drawn sun in Lightbox at chart 1, which is the ceiling value #e2e2e1.
- Screenshots (gitignored), in screenshots/batch01/part3/: each page at 1920 by 1080 in Day and Night (`<slug>-day.png`, `-night.png`), each stage alone (`<slug>-stage-*.png`), Lightbox open on the PDF page (`lightbox-pdf-*.png`), and the scripts.
- **Review images: `part3-sheet-day.png` and `part3-sheet-night.png`**, three tiles per row. Lightbox appears twice, open, since the open window is the piece.

## Skipped or uncertain
- The Part 2 server was still running on port 3210 with an old build. I left it alone and ran checks on port 3211 (`next start`). Port 3210 does not serve this part.
- Data Table has no rows per page control and no Shift range selection (rows are picked one by one with their boxes). Neither was in the brief.
- Tree View has no type to find (jumping by first letter), which the ARIA pattern lists as optional.
- Lightbox has no zoom or swipe.

## Icon swaps
IconMCP was not reachable again: the tool permission was not granted in this headless session. Following rule 4, I used icons already in icons.tsx. No icon was added.

| Piece or need | Wanted | Used instead (already vendored) |
|---|---|---|
| Data Table (Library icon) | data grid | GridViewIcon |
| Description List | key and value list | AlignLeftIcon |
| Diff | compare | LayersIcon |
| Lightbox | image viewer | MonitorIcon |
| Stat Card | stat or metric | LayoutDashboardIcon |
| Timeline | activity | VerticalTimelineIcon (shared with Trace) |
| Tree View | tree | GitBranchIcon |
| Truncate | ellipsis text | MoreHorizontalIcon |
| Tree View folders | folder, folder open | BoxIcon |
| Checkbox partial state | minus | MinusIcon (a fit) |

If IconMCP is allowed later, these 8 Library icons and a folder pair are worth vendoring.

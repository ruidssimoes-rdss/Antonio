# Changelog

What changed in António, newest first. Breaking changes are listed first in each release.

## Since 2.0.0

4 December 2026

### Breaking

- **Progress**: `value` must be a number. Progress is determinate only; use Spinner when the end is unknown.

### Added

- **Glass Mark**: new piece. The António mark as five lit glass pills with slow motion inside and a light that follows the pointer. It holds still with reduced motion or `speed={0}`, and falls back to the plain mark where WebGL is unavailable. Install with `npx antonio-ui add glass-mark`.
- **Get started**: now the docs home. It fills the panel, with the Glass Mark on one side and, on the other, what António is, one prompt to paste into your coding agent, and the commands to run yourself. Full install steps live at /get-started/install.
- **App Shell**: `brand.menu` adds a context menu to the logo, opened with a right click or a long press. A plain click still goes home. On this site it holds quick actions: copy the setup command, copy the agent skill command, copy a link to the page, view the source, and download the mark as SVG or PNG.
- **App Shell**: `brand.href` makes the logo a link, using your app's own link component when one is set.
- **Data Table**: `pinFirst` keeps the selection and first column in place while the rest scrolls sideways, with a divider and an edge fade. The pinned column is capped at `240px`.
- **Data Table**: `pinHead` keeps column titles and totals in place while rows scroll inside the frame, up to `--size-table-pinned`.
- **Data Table**: `focusColumns` shows only the listed columns, for example while a side panel is open. The user's own column choice comes back afterwards.
- **Data Table**: `selectedRowIds` and `onSelectedRowIdsChange` let a bulk action bar read and clear the selection.
- **Data Table**: `scrollWave` sets where the scroll indicator sits: outside the frame by default, inside for a table that sits flush in a clipping box.
- **Page Header Actions**: `more` takes a list of actions that always live in the More menu. A destructive action goes last, after a divider.
- **Scroll indicator**: a new wave indicator replaces the old tick column on every scrolling surface. It is flat at rest, swells with scroll speed around the current position, and settles when scrolling stops. It runs at the same speed on 60Hz, 120Hz and 144Hz screens.
- **Tokens**: `--size-table-pinned` and `--shadow-pinned-edge`.

### Changed

- **Tooltip**: Removed the beak and its tokens (`--size-beak`, `--size-beak-tuck`), and standardized the trigger offset to `6px`. Added a `300ms` open delay on first hover, with instant transitions when moving to a neighboring tooltip within `400ms`.
- **Submenus** (Context Menu, Menu, Menubar): open beside their parent menu with a `4px` gap instead of overlapping it. A Context Menu submenu's first row lines up with the row that opened it.
- **Progress**: fills the width of its row, uses Meter's `8px` label gap (was `12px`), and animates width only over `150ms`.
- **App Shell**: the logo stays in the same spot when the sidebar folds.
- **App Shell**: a section opens on its own only when one of its pages is current, and clicking an open section closes it without moving the tree. Rows keep `4px` of room so focus rings and fills are never clipped.

### Fixed

- **Meter**: an empty range or a value outside it no longer breaks `look="blocks"`. Any value above zero lights at least one block, and anything short of full leaves one dark. Invalid `blocks` counts are rounded to a whole number. Animation stops with reduced motion.
- **Data Table**: rows that arrive after the first render all show in unpaged and grouped tables. A header drag released away from the header no longer swallows the next click. Hiding a column clears its filter. Enter on a resize handle fits the column. Resizing and dragging no longer re-render every row on each pointer move. A new `id` starts from the default layout.
- **Orb**: keeps responding after sitting in a hidden tab panel, returns to center when the pointer leaves the window, ignores invalid size, speed and strength values, lets clicks pass through, and falls back to a still gradient when graphics are unavailable.
- **Long text**: Badge, chart labels, Navigation Menu links, Nav Item rows and Breadcrumb now truncate with an ellipsis instead of being cut or wrapping.

## 2.0.0

4 December 2026

A new navigation model for App Shell. This release clears every New and Updated mark on the site.

### Breaking

- **App Shell**: the Strip layout now has a top bar above the panel, holding the logo, the fold button, a breadcrumb, Search (`⌘K`) and an end slot. The sidebar is a tree: a nav item with `items` becomes a section that opens in place, one section at a time. The sidebar is `224px` wide (was `256px`), with a `12px` gap to the panel (was `24px`), and the panel corner is `6px` (was `12px`).
- **App Shell**: `sidebarContent` now works with the Rail layout only.
- **App Shell**: Strip folds by default. It is folded below `1280px` and open above, until the user changes it. The choice is kept per shell `id`. Set `foldable={false}` to turn this off.
- **App Shell**: folded, the sidebar is a rail of section icons. Clicking an icon opens the section's own page; hovering shows that section's pages in a card.

### Added

- **App Shell**: `stripEnd`, `breadcrumb`, `linkComponent` (your app's own link) and `onNavigate` (for Search). Nav items take `items` and `badge`. Footer rows with initials show an Avatar.
- **Search Input**: `matches` and `total` show a count such as "12 of 146" while there is text.
- **Card**: `selected`, `onSelect` and `onOpen`. Click or Space selects, double click or Enter opens.
- **Button**: `variant="chip"`, a `24px` control with no fill at rest, with `empty` (dashed edge) and `attention` (warning colors) states.
- **Status Dot**: `fill="ring"` for to do and `fill="half"` for in progress.
- **Badge**: status tone `info`, on the new `--info-ink` token.
- **ComboboxScope**: a scope line with a count between a menu's search and its list.
- **CheckboxMark**: the checkbox box on its own, for rows that act as the checkbox.
- **File Drop Zone**: `onBrowse`, for pages that keep their own file input.
- **Document Viewer**: new piece. Shows a document's pages in a scrolling column under a pinned toolbar with page count, zoom (50% to 300%), rotate and full screen.
- **Period Picker**: new piece. Steps through months, quarters and years, or a custom range with presets. Periods outside the data can be disabled, and partial or empty periods are marked.
- **Halftone Field**: new piece. A slowly drifting halftone texture in two theme colors (`--field-ink`, `--field-paper`). Pauses off screen and shows a still frame with reduced motion.
- **Chart**: `ChartMatrix`, a dot matrix chart with one column of squares per week or month, counting down below zero for losses.
- **Table**: `TableTotalRow` for subtotal, total and attention rows in a footer. Data Table takes `totals`, aligned to its columns as they move or hide.
- **Table**: `TableGroupRow`. Data Table takes `groupBy` and `groups` for folding row groups, with `openGroups`, `onOpenGroupsChange`, `hideHeaderWhenFolded` and `currentRowId`.
- **App Shell**: `width="half"` on the aside, a resizable side panel that starts at half the panel width.
- **App Shell**: `sidebarContent`, `foldable`, `footer`, `scrollRef`, `phoneLayout="dock"` and `labels`, for every word the shell shows or reads out.
- **Scroll Area** and **Scroll Progress**: `gutter` keeps `12px` clear beside the scroll indicator.
- **Message**: `MessageBody` and `MessageActions`, with Reply, React and a More menu shown on hover, focus or always on touch.
- **Meter**: `look="blocks"`, a row of thin blocks.
- **Tokens**: `--chart-6` and `--chart-7` for charts with six or seven series, and `--logo-1` to `--logo-5` for the mark.
- **Agent skill**: install it with `npx antonio-ui add skill`, or read it at /skill.md. It tells coding agents to build with António first. /llms-full.txt has every page in full.
- **New mark**: five pills from ink to paper that follow Day and Night, recoloring one after another on a theme change.

### Changed

- **Table Footer**: back to the half-strength muted fill.
- **Badge**: no longer makes a table row taller.
- **App Shell**: draws the right layout on first paint at every width, so nothing moves when the page's code loads.
- **Site**: now at www.antonio-ui.com.

### Fixed

- **Install**: Command and App Shell no longer use `asChild` internally, so installing every piece type checks cleanly.
- **Layout shift**: buttons, sidebar rows and demos keep their size from the first paint, so pages no longer jump while loading.

## 1.0.0

3 December 2026

First public release, under the MIT licence.

- **Theme**: one theme file, `antonio.css`, with Day and Night, a warm grey scale, `28px` controls, `6px` control corners and `12px` card corners.
- **Pieces**: every stock piece, restyled, plus pieces of its own such as App Shell, Data Table, Stat Card, Orb, Trace and Rolling Counter.
- **Blocks**: full screens built only from pieces, each with a visual check so a piece change that shifts a block shows up at once.
- **Foundations and Motion**: pages for color, type, spacing, corners and every motion pattern, each with code to copy.
- **Installer**: `npx antonio-ui init` for new and existing apps. It checks before it writes, never overwrites an edited file, and type checks before and after.
- **Accessibility**: screen reader labels across pieces, focus that stays put after a delete or remove, and stronger quiet text in Day and Night.

## Before 1.0

- **2 December 2026**: added the Orb piece, the standalone theme file and installer (`npx antonio-ui init`, `npx antonio-ui add`), rebuilt the Foundations pages, and added the Right panels block.
- **1 December 2026**: moved the site into a single panel shell, added the Layout and Icons pages, and added a check that tracks local edits against the registry.
- **30 November 2026**: shipped the landing page, App Shell's strip layout, and the redesigned Card and Stepper.
- **29 November 2026**: built the registry (`/r/<name>.json`), /llms.txt, the brand layer (`brand.css`), App Shell, and the first blocks: Sign in, Settings, Table with filters, Dashboard header, Empty states, Site nav, Footer, FAQ, Feature grid, Steps and Pricing.
- **28 November 2026**: added animated Library tiles, Copy prompt, and new pieces including Rolling Counter, Image Compare, Slide to Confirm, Hold to Confirm, Context Meter, Popup, Prompt Box and Animated Icon.
- **27 November 2026**: added the core pieces across Inputs, Display, Actions, Feedback, Navigation and Layout, plus the Motion section and page transitions.
- **26 November 2026**: started from the stock pieces, then brought in the warm grey scale, Day and Night, the type scale and `28px` controls.

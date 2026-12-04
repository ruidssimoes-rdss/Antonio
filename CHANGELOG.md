# Changelog

What changed in António, newest first.

## 4 December 2026

Version 2.0.0

### Breaking

- **App Shell**: Strip has a new top bar and a section tree in the sidebar, `224px` wide (was `256px`), folded by default below `1280px`. `sidebarContent` now works with Rail only.
- **Progress**: `value` must be a number. Use Spinner when the end is unknown.

### New

- **Glass Mark**: the António mark as five lit glass pills that follow the pointer (`npx antonio-ui add glass-mark`).
- **Scroll indicator**: a wave that swells with scroll speed replaces the tick column across sidebars, tables and menus.
- **App Shell**: a top bar with breadcrumb and centred `⌘K` search, a section tree that folds to an icon rail, and `brand.menu` for right-click actions on the logo.
- **Data Table**: `pinFirst`, `pinHead`, `focusColumns` and controlled row selection (`selectedRowIds`).
- **Pieces**: match counts on Search Input, `selected` on Card, `info` tone on Badge, `ring` and `half` fills on Status Dot, and a `chip` variant on Button.

### Updated

- **Get started**: now the docs home, with the Glass Mark, one prompt for your coding agent and the commands to run yourself.
- **Tooltip**: no beak, a `6px` trigger offset, and a `300ms` open delay with instant moves between neighbouring tooltips.
- **Submenus**: Context Menu, Menu and Menubar submenus open `4px` clear of their parent instead of over it.
- **Progress**: fills its row, with an `8px` label gap and a `150ms` width transition.
- **Credits**: one line per project with its licence and copyright, and each licence text once at the bottom of the page.

### Fixed

- **Data Table**: rows that load after the first render, column drag cleanup, pinned filter and totals alignment, and resize performance.
- **Orb**: recovers from a lost graphics context, falls back without WebGL, and keeps tracking the pointer after a hidden tab.
- **Meter**: empty ranges, values out of range and block rounding.
- **Long text**: Badge, chart labels, Navigation Menu and Breadcrumb truncate with an ellipsis instead of being cut.

## 3 December 2026

Version 1.0.0

### New

- **Release 1.0.0**: first public release, under the MIT licence.
- **Document Viewer**: a document's pages under a pinned toolbar with zoom from `50%` to `300%`, rotate and full screen.
- **Period Picker**: step through months, quarters and years, or pick a custom range.
- **Halftone Field**: a slow drifting halftone texture in two theme colours.
- **Chart**: `ChartMatrix`, a dot matrix chart, and two more chart colours (`--chart-6`, `--chart-7`).
- **Table**: totals rows (`TableTotalRow`, Data Table `totals`) and folding row groups (`TableGroupRow`, Data Table `groupBy`).
- **App Shell**: a half-width resizable aside, sidebar content, folding, a footer and a phone dock.
- **Agent skill**: `npx antonio-ui add skill`, plus `/skill.md` and `/llms-full.txt`.
- **New mark**: five pills that follow Day and Night.

### Updated

- **Accessibility**: screen reader labels across pieces, steadier focus and stronger quiet text.
- **Site**: now at [www.antonio-ui.com](https://www.antonio-ui.com).

### Fixed

- **Layout shift**: App Shell, buttons and demos keep their size from the first paint.
- **Install**: installing every piece type checks cleanly again.

## 2 December 2026

### New

- **Orb**: a soft turning orb in the theme's colours.
- **Installer**: `npx antonio-ui init` and `add`, with the theme in its own file, `antonio.css`.
- **Right panels**: a block of side panels beside a bookings table.

### Updated

- **Foundations**: all twelve pages rebuilt.

## 1 December 2026

### New

- **Foundations**: Layout and Icons pages.
- **antonio-check**: lists which António files in your app you have edited.

### Updated

- **Site**: every page sits in one panel shell.

## 30 November 2026

### New

- **Landing page**: a full screen generative landscape.
- **App Shell**: the Strip layout.

### Updated

- **Card** and **Stepper**: redesigned.

## 29 November 2026

### New

- **Registry**: every piece at `/r/<name>.json`, plus `/llms.txt`.
- **Brand layer**: `brand.css` for your own accent.
- **Blocks**: Sign in, Settings, Table with filters, Dashboard header, Empty states, Site nav, Footer, FAQ, Feature grid, Steps and Pricing.

## 28 November 2026

### New

- **Pieces**: Rolling Counter, Image Compare, Slide to Confirm, Hold to Confirm, Context Meter, Popup, Prompt Box and Animated Icon.
- **Library**: animated tiles and Copy prompt on every page.

## 27 November 2026

### New

- **Pieces**: the core set across Inputs, Display, Actions, Feedback, Navigation and Layout.
- **Motion**: the Motion section and page transitions.

## 26 November 2026

### New

- **Theme**: the warm grey scale, Day and Night, the type scale and `28px` controls.

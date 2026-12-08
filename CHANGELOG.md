# Changelog

What changed in António, newest first.

## 8 December 2026

Version 3.7.0
Version 3.6.0
Version 3.5.0
Version 3.4.0
Version 3.3.0
Installer 0.3.0

### New

- **Foundations**: Type is now five pages, Faces, Text, Headings, Figures and Code, in their own Type group. The old Type address opens Text.
- **Tour**: a guided walk through a screen, one step at a time. Each step is a `320px` card on the popover paper pointing at a part of the screen, with the scrim over the rest and a cut-out ring round the part. A step with no target, or a hidden one, sits in the middle. Esc skips, the arrows go back and next, and below `768px` the card docks to the bottom. Every label is a prop.
- **Icons**: `CircleHelpIcon`, a question mark in a circle, for Help.
- **Theme**: New roles for the colour profile: `--sunken` wells with `--on-sunken` for what sits in them, hover and press steps for Primary and filled controls, `--disabled` and `--disabled-foreground`, `--border-subtle`, and a tint and edge for each status colour and for cobalt (`--success-subtle`, `--destructive-border` and so on). Button, Badge and Tabs use them. Transparent controls hover at 6% in Day and 11% in Night, the Night panel is `#111111` and the dialog backdrop is deeper (40% Day, 60% Night).
- **Installer**: `npx antonio-ui check` reads an app against António's rules and lists each break with its file, line, rule and fix: colours, sizes, spacing, weights, motion, icons, dashes, tokens set over António's and edited António files. It exits with 1 when there is a break. Hints from the composition rules, such as a box inside a box or more than 7 columns, are listed as worth a look. `--json` gives every finding to agents and scripts.

### Updated

- **Glass Mark**: Now drawn in about 3,200 dots, one grey per pill. The pointer pushes them and they spring home; a press throws them out and they gather back into the mark. Same props as before.
- **Rules**: Rule 13, One page skeleton: every page keeps the top row, no title in the panel, only the page's buttons in the top row, one gutter, sections `40px` apart, reading text in one `600px` column centred in the page and full-width stages. The checklist and the agent skill have the step too.
- **Site**: Every page now follows rule 13. Content starts at the same height on every page, the panel's padding is 5% of the window from `768px` (`96px` at `1920px`, `72px` at `1440px`), Changelog, Credits and Rules sit in one centred `600px` column instead of their own padding, and Blocks and Patterns have Grid or List.
- **Library**: Pieces are grouped as in the sidebar, tiles show only the name, and each piece has one stage that fills the panel, one demo at a time, picked from a menu in the top row beside the width and code controls, Copy prompt and Install.
- **Library pages**: under the stage, every piece page shows how to use it, the install command and the import, then a props table with each prop's type, default and what it does, read from the source. The `.md` copy carries the same tables.
- **Theme**: A new colour profile. The greys are neutral. Fills, hovers and borders are see-through black in Day and white in Night, so they sit cleanly on any surface. In Night, App Shell's panel sits on a near-black frame (`#050505`), the Night page is `#0b0b0b` and Night text goes up to `#efefef`. Red, green and amber are redrawn, each at 4.5:1 or more as text.
- **App Shell**: `gutter="fluid"` pads the panel 5% of the window, from `24px` to `96px`.
- **Foundations**: Each page opens on its content instead of a title; section captions sit under their heads; every stage has `12px` corners and `32px` padding.
- **Foundations**: Every page is a set of specimen lists in one centred `768px` column: the specimen on the left, its prop, class and size on the right, click a chip to copy it. Colour shows its roles as tiles, then contrast. Every page ends with its rules.
- **Install guide**: Requirements, commands, notes, brand and agent files as specimen lists. The package manager switch sits on the Commands label.
- **Curves and timings**: The curves and the five durations are listed under the stage, with their classes.

### Fixed

- **Foundations**: Type and Size showed wrong values (`NaN`, `14/20`) after the fonts moved into their own theme block.

## 7 December 2026

Version 3.2.0

### New

- **Editorial page**: a site block for a whole one-page site for a small business that takes orders by message: header, hero, photo, story, two-up gallery, how it works, an invitation tile, questions and footer, fed by one data object. Every section is exported on its own.
- **Media Slot**: a fixed-shape place for a picture, a film or a cutout (`square`, `4:5`, `4:3`, `16:9`). Empty, it is a muted placeholder with a hairline and `12px` corners.
- **Brand Sphere**: a still round mark in the brand colour, a gradient from a lighter top to a deeper foot made from one colour; `tone="empty"` for the other side of a thread. Sizes `20px`, `24px` and `32px`.
- **Peek Card**: a card in two halves, an intro and a panel that peeks in from the end and foot edges; stacks below `768px`.
- **Requirements**: Get started, the install guide, `/llms.txt` and the agent skill list what an app needs: `next` 15 or newer with the App Router, `react` 19, `tailwindcss` 4, TypeScript with the `@/*` alias, and Node 20.18 or newer.
- **Markdown copies**: the Library, Foundations, Motion and Blocks overviews, Get started, the install guide, the Changelog and Credits now have `.md` copies too.
- **Site Column**: the `440px` column for a small site, with parts breaking out to `680px` from `768px`; from `1680px` the whole column grows by a quarter, type included.

### Updated

- **Text**: `tone="muted"` for the quiet half of a two-tone heading, and `italic` for one word.
- **Page Header**: `PageHeaderTitle` takes `wrap` to run to more lines instead of ending in an ellipsis.
- **Patterns**: The page now says how a pattern differs from a block. The rules are now 12: Columns covers what is hidden and what comes back, actions that fix a problem move to One problem, one place, the aside is defined, and every check passes or fails. Each prompt is a full spec with the data, the build steps, loading, empty and error states, and the checks pasted in, and every pattern's `.md` page carries it. The List and Record prompts also say how the screen reads on a phone and with a keyboard. On List, Payment is now the colour column, since unpaid is the job. A key under the intro explains the New and Updated marks.
- **Rules**: The rules live in one place, `/patterns/rules`, now also at `/patterns/rules.md`; `/patterns.md`, `/llms.txt` and the agent skill link to it. Links to a rule use its name (`#columns-fit-the-panel`); old numbered links still open the rule they meant.
- **Changelog**: A line under the title explains the New and Updated marks used across the site. Every day shows the release it shipped in, and the installer's version on the days it was published.
- **Button Group**: `look="tray"` sets the buttons apart on one secondary fill, `4px` in and `4px` apart; an outline button sits raised on the page colour and ghost buttons darken the tray on hover. On touch each button reaches `44px` tall.
- **Editorial page**: The header holds FAQ and the contact action on one tray, with a `32px` theme switch beside it.
- **Activity Calendar**: In a narrow place, such as a phone or half of a Split Layout, the squares shrink below `cellSize` so all seven days fit beside the month names.
- **Paged Reader**: On a phone the page dots take only the room between the arrows, so pages share dots sooner and the strip never runs under its neighbours.
- **Patterns**: On a phone a pattern's title wraps instead of ending in an ellipsis, the live frame is `70%` of the screen tall so the page scrolls past it, and the pins, rule links and copy button reach `44px` targets.
- **Installer**: `init` checks every requirement before it writes anything and lists all that are missing in one message, with a link to the requirements. It adds Geist Mono beside Inter in the root layout.
- **Theme**: `--font-sans` and `--font-mono` end in the system's own sans and mono, so text never falls back to a serif when the fonts are not loaded.
- **Site**: the sidebar foot shows the release beside Changelog, the licence beside Credits, and links to the source. Home and Credits link to the source, the installer on npm and the MIT licence.

### Fixed

- **Foundations**: the Corners, Surfaces and Size cards match their pages (three radii, four surfaces), Flat is described without a shadow everywhere, Button shows all four of its sizes, and Day and Night explains `.theme-light` beside `.light`.
- **Today**: On a phone the foot shows Level 1 and Level 2 without their names, so the next level no longer covers the unit dots, and page numbers stay on one line.
- **Library**: The Paged Reader demo's table wraps its longer lines on a phone instead of cutting them off.
- **Library**: The Paged Reader, Split Layout and Page Grid cover previews now follow Night, with the Maré teal in its Night value, and the App Shell foot demo offers Day when the site is in Night.

## 6 December 2026

Version 3.1.0
Installer 0.2.1

### Updated

- **Activity Calendar**: `from` and `until` show a fixed span in place of `weeks` (a quarter, say): days outside it are blank, days after today are quiet tiles at half the empty fill that take no tooltip, focus or select, and the summary counts only days lived. `todayLook="dither"` marks today with a `2px` ring of `1px` checks in the brand and its faint level instead of the `2px` text colour ring.
- **Patterns**: Now a section of 11 patterns in three groups: Screens, States and Flows. Each pattern shows a live screen with numbered notes pinned on it, each tied to a rule, plus the block to start from, what to test it with and a prompt for your agent. The 13 rules and the checklist moved to `/patterns/rules`, and every pattern has its own `.md` page.
- **Activity Calendar**: `describe` gives every day up to today a Tooltip on hover, keyboard focus and tap (Escape closes it); the grid becomes one Tab stop with arrow keys by day and week and Home and End along the row, each day reads its own name (`labels.day`), and `onDaySelect` runs on click, Enter and Space. `align="days"` centres the seven day columns in the width given, with month names hanging to their left. Without these props nothing changes.
- **Today**: The calendar centres on its day columns and names each day's sessions on hover, focus or tap.
- **Pulse**: `pressable` makes it answer a click, Enter or Space: the outline wobbles like jelly from the pressed side, a spray of dots flies off, and it settles back into its state within about `1s`. Off by default, still under reduced motion.
- **Foundations**: Cut copy across all 12 pages to cheat-sheet length with units on every number, removed internal "In the code" notes, fixed the Icons tile stroke (`1.4px`) and Layout gutters (`16px` phone, `24px` from `md`, `40px` at `1680px`) plus the adaptive sidebar fold. Renamed Marks to Selection (`/foundations/selection`) and Elevation to Surfaces (`/foundations/surfaces`) with redirects, ordered pages by layer (Visual, Geometry, Interaction), and added the Grid or List switch on the overview.
- **Motion**: Added a Principles page covering the seven motion rules and press feedback, cut copy across all pages to cheat-sheet length, and added three-layer and decision summaries to Reduced motion and Overlay entrances. Renamed Day and Night to Theme switch (`/motion/theme-switch`), Tooltip grow to Tooltip (`/motion/tooltip`) and Sidebar give back to Sidebar reflow (`/motion/sidebar-reflow`), and moved Scroll wave to `/motion/scroll-wave`, all with redirects. Grouped pages into five groups and added the Grid or List switch on the overview.
- **Library**: Organised all 120 pieces into 11 groups (A to Z inside each) in the sidebar and overview filter, renamed Nav item to Nav Item and Empty to Empty State, and tightened tile captions, demo labels and agent guidance (Copy prompt and `.md` pages) with explicit units.
- **Blocks**: Organised into four groups (Starters, App, Workflows, Site) in the sidebar and overview. Shortened captions to fit a single title line and moved each block's full parts list into its agent guidance.
- **App Shell**: Grouped sidebar sections fold under their own row (one group open at a time, current page first), and the folded flyout lists pages under group titles.
- **Truncate**: `TruncateLine` adds `cut` (`end` default, `middle` to keep file extensions, `start` for paths) and `keep` for middle-cut character count. Added `TruncateText` without a Tooltip.
- **Page Grid**: `look="cover"` lists parts as wide `16:9` covers the app draws, with `renderMeta` and `renderStatus` lines, a one-line title, a `2px` brand ring on the current one and 2, 3, 4 or 6 columns by width (6 from `896px`).
- **App Shell**: `contentAlign="fill"` gives the page the whole panel with no padding and no shell scroll, and `stripActions` puts a page's own actions in the top strip before its end, on a phone too.
- **File Upload, Attachment and Document Viewer**: File Upload and Document Viewer (`name` prop) now truncate long file names in the middle so extensions stay visible; `AttachmentTitle` accepts `cut`.

### New

- **Split Layout**: Two cards side by side that fill the app panel, `12px` apart on the faint brand ground or the panel's own, with an optional `44px` foot card. `ratio` sets the widths (`1:1` default); below a `1000px` panel they stack (`stackOrder="end-first"` puts the end card on top). Each card starts at the top or centres both ways (`align`). Get started now sits on it.
- **Activity Calendar**: Days of activity as a vertical calendar: seven day columns, one row per week oldest first, month names beside the rows, four levels plus empty, today ringed inside its square, a Less to More legend or an `empty` line. `28px` squares by default (`cellSize`).
- **Today**: App block for a learner's first page on Split Layout: an Activity Calendar, the lesson to pick up and the level in the foot, with a grid button that swaps in every unit as Page Grid covers.
- **Paged Reader**: A long read as numbered pages in the app panel, in three views: `spread` (two facing pages `12px` apart), `single` (one page at `640px`) and `continuous`. A spread shows from a `1000px` panel and never with pages under `440px`. Turns with the arrow keys, a swipe or the folio in a `150ms` cross fade, on a ground with a faint grain, and moves focus to the new page's heading. `PagedReaderOptions` and `PagedReaderGridButton` sit in App Shell's top strip.
- **Page Grid**: The whole read as `3:4` thumbnails with numbers and titles, marking the current, done and folded pages, with an All or Folded filter and arrow key moves.
- **Page Strip**: One tick per page (`6px` by `4px`, current `10px` by `6px`) for done, current, upcoming and marked pages, each a button that jumps to its page; groups past 40 pages.
- **Corner Fold**: A dog-ear toggle on a page's outer top corner, `16px` open and `36px` folded, with `aria-pressed`, a `44px` hit area and an optional key. `CornerFoldMark` is the `12px` mark for menus and thumbnails.
- **Pulse**: Live assistant state indicator in seven states (`idle`, `listening`, `thinking`, `searching`, `speaking`, `done`, `error`) at `20px`, `28px`, `64px` or any size. Renders a dot sphere below `48px` and an Orb surrounded by a reactive dot field from `48px` up. Supports voice `level`, announces state changes to screen readers, and pauses off screen, in hidden tabs and under reduced motion.
- **Screen Stage**: Renders a real screen at true scale, cropped as a square tile (`440px` design width) or wide stage (`920px` by `600px`), with Day and Night images. Linked stages reveal a title bar on hover (`150ms`) and at rest on touch; `ScreenStageBar` is exported standalone.
- **Portfolio home**: Site block for a personal front page with a `440px` column (Orb, bio, links) and Screen Stage project tiles.
- **Project page**: Site block for a short case study with a wide Screen Stage, two-part story, close-ups, results and next project.

### Fixed

- **Portfolio home and Project page**: The installer and `npx antonio-ui update` now copy demo images into `public/blocks/portfolio` without overwriting existing files.
- **Screen Stage**: Failed images render an empty window instead of a broken image icon.
- **Checkbox and Radio**: Checked invalid states now keep the red border in Day as well as Night, matching Switch.
- **Surfaces and shadows**: Removed shadows on Sheet, Tooltip, Navigation Menu indicator and inset Sidebar (matching Dialog, Alert Dialog and Drawer). Switched Toast, Chart tooltip and floating Sidebar to `--paper-shadow`, and gave the Tabs indicator the thumb shadow.
- **Dialog and Alert Dialog**: Fade only over the scrim (no centre scale), `150ms` in and `100ms` out, using transitions so reopening mid-close reverses smoothly.
- **Trigger popups**: Popover, Tooltip, Select, Combobox, Hover Card, Context Menu, Lightbox and Navigation Menu now reverse smoothly when reopened mid-close instead of restarting.
- **Sheet and Toast**: Faster exits at `200ms` with a new `--duration-leave` token (entrances stay `300ms`), and a `100ms` scrim fade on Sheet.
- **Hover Card and App Shell**: Standardised hover warm-up to a `300ms` open delay with instant handoff within `400ms` across Hover Card and the folded sidebar flyout, matching Tooltip.
- **Navigation Menu**: The panel glides between items using `translate`, so it never animates `top` or `left`.
- **Transitions**: Replaced `transition-all` with explicit properties on Button, Badge, Toggle, Accordion, Input OTP, Dropdown Menu, Navigation Menu and Sidebar.

## 5 December 2026

Version 3.0.0
Installer 0.2.0

### Breaking

- **Range Slider**: removed. Use Slider with two values and `minGap` (`npx antonio-ui add slider`).
- **Separator with label**: removed. Separator takes `label` and `align` itself.
- **Popup**: renamed Inline Select. Imports move to `@/components/ui/inline-select`, and every part is now `InlineSelect*`.
- **Slide to Confirm**: no longer a piece. It lives on as a Motion study; use Hold to Confirm in apps.
- **Questionnaire**: now a block under Blocks, App (`npx antonio-ui add questionnaire`), no longer listed under Inputs.
- **Drawer**: the bottom touch sheet only. `swipeDirection` is gone; use Sheet for the other sides.
- **App Shell**: the Rail look is gone, with `account`, `title`, `defaultSidebarOpen` and `sidebarContent`. Phone layouts are the menu button (default) and `dock`.
- **Icons**: `antonio-icons` now installs the 105 icons the pieces, blocks and code samples use, down from 245. The site's own icons no longer ship, and four unused icons (Range Slider, Copy Captured, Divider Ornament, Motion Path) are gone.

### New

- **Installer**: `npx antonio-ui update` lists the pieces António has changed since the app added them, says what changed in each, and updates the ones the app did not edit. `--check` checks without writing, `--yes` skips the question, and `--replace` keeps the app's copy in `.antonio-backup` first.
- **Install**: a package manager switch (npm, pnpm, bun, yarn) on every install command, remembered between visits.
- **Slider**: `minGap` keeps two thumbs a set distance apart and pushes the other thumb on arrow keys.
- **Ambient**: a new Library group for Glass Mark, Halftone Field and Orb.
- **Questionnaire block**: a guided booking, one question at a time, in two states, Booking and First school.
- **Slide to Confirm study**: on the Motion pages, with the spring and rubber it shares with Slider.
- **Prose**: formatted text from Markdown (headings, lists, inline code, code blocks, quotes, tables) on the `13px` reading step, with a `sm` size for comments.
- **Inspector**: a record's properties in two columns, each value edited in place as text, a choice or a date, in `28px` rows.
- **Swatch Picker**: pick a tag or category colour from theme tokens only; the value is the token's name. New `--swatch-1` to `--swatch-5` run ink to paper in Day and Night.
- **Notification Inbox**: a bell with an unread dot that opens notifications grouped by day, with Mark all read.
- **Shortcut Sheet**: every keyboard shortcut on one dialog that opens on `?`, grouped and filterable.
- **Chart**: `ChartArea` for area charts, stacked bars with `stackId` and `corners="none"` on `ChartBar`, and `ChartStrip`, a whole split into its parts on one bar.
- **Site hero**: the top of a front page, with one display title, two lines, a primary and a quiet action, the rating as proof and a Halftone Field beside or under it.
- **Billing and usage**: a month's use against the plan, with a Period Picker, four metric tabs, a block Meter and daily bars, the charges with the bill as totals, and the invoices.
- **Team and permissions**: an invite row, the members table, the role changed in the right panel, pending invites with Resend and Revoke, and what each role can do.
- **Onboarding checklist**: setup progress and six steps in a vertical Stepper, the current step with its action and Skip, and a done message at the end.
- **Command palette**: App Shell's Search and `⌘K` wired to a full palette, with recent items, scopes on `Tab`, actions with their keys and a key hint foot.
- **Reconciliation block**: a bill checked line by line against its invoice, with the invoice in a half-width aside. Picking a line that differs scrolls the invoice to it, and the total stays in the attention ink until nothing is left to explain.
- **Unsaved changes block**: a form with no Save button until something changes, then a bar with the change count, Reset and Save. The count opens every change, old value beside new.
- **Agent approval block**: an assistant's proposals as cards with a folded trace, each value old beside new, and Approve, or Hold to Confirm when the change cannot be undone.
- **Document Viewer**: `marks`, `activeMark` and `onMarkSelect` draw boxes over a page, scroll the active one into view and make each box pressable.
- **Action Bar**: `summary` replaces the count with a control of your own, and `closeButton={false}` hides the close button.
- **App Shell**: `onSearch` opens your own command palette from Search and `⌘K`; `floating` places a bar over the foot of the content, `12px` above the edge and clear of its scroll; `asideSheetOpen` with `onAsideSheetOpenChange` opens the aside's Sheet below `1024px` from your own controls.
- **Page Header**: `size="display"` on the title (`32px` on `36px`, wrapping instead of cut), and actions take `disabled`.
- **Density Strip**: a slim strip of daily bars over a list's dates, with a window you drag to narrow the rows live (`npx antonio-ui add density-strip`).
- **Filter Bar**: `FilterQuery`, one field where filters are typed as `key:value` (`status:pending`, `amount:>500`) or picked from suggestions, shown as operator pills with a live count of matching rows.
- **Number Field**: `scrub` with `label`, to drag the label and change the value, `2px` a step, Shift for ten steps and Alt for a tenth.
- **Starter blocks**: List, Detail, Settings and Overview starters, bare App screens with no domain in them, first under Blocks, App (`npx antonio-ui add starter-list`).
- **App starter**: `npx antonio-ui add app-starter` brings App Shell, Page Header, the update check and the agent skill for a new app's first screen. `init` still brings the theme only.
- **Patterns**: a new section of the site with 13 composition rules, each with a check you can count (actions, bands, metrics, colour columns, columns that fit at `1440px`), and two heavy screens built twice, before and after the rules. Also at `/patterns.md` for agents.
- **Theme Toggle**: the Day and Night switch as a piece (`npx antonio-ui add theme-toggle`), the new theme growing as a circle from the button in `400ms`.
- **App Shell**: `foldBelow` sets the window width below which the sidebar starts folded, and `gutter` sets the panel's padding.
- **Item**: `ItemGroup` with `variant="outline"` is a bordered row list, one frame with a hairline between rows, `32px` rows with size `sm`.

### Updated

- **Empty**: `kind` (first-run, no-results, filtered, error, no-access, done) and `size` (page, card, inline). The new `tile` media holds the icon in a `40px` tile coloured by its kind (`48px` at page size, `24px` inline), and `tone` sets the colour by hand.
- **Error State**: `ErrorStateMedia` takes `variant="tile"`, and `scale` passes Empty's page, card or inline size through.
- **Empty states**: each moment shows its tile at page size, with no box around the message.
- **Icons**: the 105 icons that come with the pieces are redrawn as António's own, on the 16px grid with a `1.4px` stroke and `2px` corners, in two layers. At rest the details sit at 40%. Hover lifts them to full; on an active control (current page, pressed, selected, on) one part of the icon also fills. The site's own 132 icons and Animated Icon are redrawn the same way, so every icon in António is now its own drawing.
- **App Shell**: the sidebar starts folded when keeping it open would leave the content under `1000px`, the docked aside counted (was below a `1280px` window), and the panel pads `24px` up to `1680px` and `40px` from there (was `40px` from `768px`). `gutter="default"` keeps the old padding.
- **Agent skill**: opens with a five-step "Before you build a screen" checklist and the 13 composition rules with their checks; /llms.txt carries them too.
- **Card**: `look="plain"` has no box (no border, fill or padding), so it no longer draws the same box as `default`. Pricing and Feature grid sit on the page.
- **App Shell, Card**: the pages say where to start a screen, that the panel pads itself, and that a part of the panel is a `section` card, never a box inside a box.
- **Installer**: `init` adds the theme's packages with the app's own package manager, read from `packageManager` in package.json or a lockfile here or in a folder above.
- **Installer**: a piece edited in the app is never replaced by an update of another piece that brings it; that update waits and says why.
- **Card**: documented as four surfaces by job (default, plain, section, paper) with slots for icon, media, action and footer, and the `selected` prop.
- **Drawer**: the swipe handle shows by default.
- **Marker**: moves to the Conversation group.
- **Autocomplete, Combobox, Search Input**: one line on each page says which to pick. The same line is in `/llms.txt` and the agent skill.
- **Item, Nav item, Attachment**: share two row heights, `28px` (`--size-row`, size `xs`) and `32px` (the new `--size-row-lg`, size `sm`), with `10px` between icon and text (`8px` on the smallest Attachment) and a `150ms` hover.
- **Old addresses**: the five pages that moved redirect to their new place, and the installer still accepts `range-slider`, `separator-with-label` and `popup`.
- **Stepper**: a step's children sit `8px` under its description, for the current step's own action.
- **Command**: `CommandDetail` for a quiet line at an item's end, and `CommandFooter` for key hints.
- **App Shell**: a page's trail and view switcher sit in the top strip through `breadcrumb`, and the panel no longer repeats them. On a phone the strip shows the last part, the switcher included.
- **Page Header**: `look="toprow"` holds the page's own Search and actions only; the Breadcrumb moves to App Shell.
- **Data Table**: `controls` sit `8px` apart, so a list's own search can sit before its Filter Bar.
- **Data Table**: `defaultHidden` lists columns hidden at first, back from Columns; a column with `meta: { truncate: true }` cuts long text to one line so the figures keep their room.
- **Scroll Progress**: the `64px` edge fade starts inside a row pinned to that edge, so a sticky table head or totals row stays solid.
- **Chart**: on the matrix type, a column one square across widens to fill its room, so 53 weeks run the card's full width.
- **Badge**: `tone="neutral"`, a quiet grey for a settled state such as Refunded or Waitlist.
- **Right panels**: kind G edits its Properties in an Inspector, Beach as text and Instructor as a choice; a past lesson shows them read-only.
- **Colour**: the Swatches group shows `--swatch-1` to `--swatch-5` in Day and Night.
- **Document Viewer**: the Library page shows marks, two lines that differ, picked with a press.
- **Prose, Text, Code Block**: one line on each page says which to pick. The same line is in `/llms.txt` and the agent skill.
- **Table with filters, Team, Empty states**: the list's search is an icon in the controls row that opens on click, so it no longer looks like the app's search. Dashboard header and Right panels drop their page search.
- **App blocks**: the trail moves to the top strip in all twelve. Agent approval, Settings and Unsaved changes have no top row left, so their content starts at the top.

### Fixed

- **Alert**: the action has a column of its own beside the text, so a long label no longer runs over the description; below `640px` it sits under the text.
- **Library**: Orb sits in its alphabetical place in the list, not after Slider.
- **App Shell**: no hydration warning at phone width when the sidebar starts folded.
- **Density Strip**: the Library demo's Amount column sits at the right edge again.
- **Period Picker**: the period label is centred between the Previous and Next buttons, with the chevron at the right edge; the trigger keeps its `176px` width as it steps.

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
Installer 0.1.3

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

Version 0.1.0

### New

- **Orb**: a soft turning orb in the theme's colours.
- **Installer**: `npx antonio-ui init` and `add`, with the theme in its own file, `antonio.css`.
- **Right panels**: a block of side panels beside a bookings table.

### Updated

- **Foundations**: all twelve pages rebuilt.

## 1 December 2026

Version 0.1.0

### New

- **Foundations**: Layout and Icons pages.
- **antonio-check**: lists which António files in your app you have edited.

### Updated

- **Site**: every page sits in one panel shell.

## 30 November 2026

Version 0.1.0

### New

- **Landing page**: a full screen generative landscape.
- **App Shell**: the Strip layout.

### Updated

- **Card** and **Stepper**: redesigned.

## 29 November 2026

Version 0.1.0

### New

- **Registry**: every piece at `/r/<name>.json`, plus `/llms.txt`.
- **Brand layer**: `brand.css` for your own accent.
- **Blocks**: Sign in, Settings, Table with filters, Dashboard header, Empty states, Site nav, Footer, FAQ, Feature grid, Steps and Pricing.

## 28 November 2026

Version 0.1.0

### New

- **Pieces**: Rolling Counter, Image Compare, Slide to Confirm, Hold to Confirm, Context Meter, Popup, Prompt Box and Animated Icon.
- **Library**: animated tiles and Copy prompt on every page.

## 27 November 2026

Version 0.1.0

### New

- **Pieces**: the core set across Inputs, Display, Actions, Feedback, Navigation and Layout.
- **Motion**: the Motion section and page transitions.

## 26 November 2026

Version 0.1.0

### New

- **Theme**: the warm grey scale, Day and Night, the type scale and `28px` controls.

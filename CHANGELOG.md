# Changelog

What changed in António, newest first.

## 6 December 2026

### Updated

- **Foundations**: every page's copy cut to cheat-sheet length. Rules and values stay; hover hints, repeated captions and the "In the code" notes are gone, and every number carries its unit. Layout now describes the sidebar's adaptive fold, and the Icons tile gives the real `1.4px` stroke.
- **Foundations**: Marks is now Selection (`/foundations/selection`) and Elevation is now Surfaces (`/foundations/surfaces`); the old addresses redirect. Pages are ordered by layer (Visual, Geometry, Interaction), and the overview has the Library's Grid or List switch.
- **Foundations**: Layout reads App Shell's gutters correctly: `16px` on phones, `24px` from `md`, `40px` from a `1680px` window.
- **Motion**: a new Principles page sets seven rules for every moving part: intent, interruptible, quicker exits, hover warm-up, frame-rate independence, spatial origin and cheap properties, plus press feedback.
- **Motion**: every page's copy cut to cheat-sheet length, with units on every number. Day and Night is now Theme switch (`/motion/theme-switch`), Tooltip grow is Tooltip (`/motion/tooltip`), the scroll wave moves to `/motion/scroll-wave` and Sidebar give back is Sidebar reflow (`/motion/sidebar-reflow`); the old addresses redirect. Pages are grouped (System, Layout and navigation, Overlays, Controls and feedback, Studies), and the overview has the Grid or List switch.
- **Motion**: Reduced motion opens with its three layers (CSS, View Transitions, canvas and WebGL), and Overlay entrances with which entrance each overlay takes.
- **Library**: pieces sit in 11 groups, in the sidebar and the overview's filter: Layout, Navigation, Actions, Inputs, Selection and Pickers, Data and Display, Media and Charts, Overlays, Feedback, Conversation and Ambient. A to Z inside each. Nav item is now Nav Item, and Empty is now Empty State.
- **Blocks**: four groups, Starters, App, Workflows and Site, in the sidebar and on the overview.
- **App Shell**: a section's pages that share a `group` fold under a row of their own in the sidebar, one group open at a time, the current page's first. The folded flyout lists them under small group titles.
- **Truncate**: `TruncateLine` takes `cut`: `end` (default), `middle` keeps a file name's last part and extension (`-signed.pdf`), `start` keeps the end of a path. `keep` sets how many characters a middle cut keeps. `TruncateText` is the cut on its own, without the Tooltip.
- **File Upload**: long file names give way in the middle, so the extension always shows.
- **Attachment**: `AttachmentTitle` takes `cut`.
- **Document Viewer**: takes `name`, the file's name at the toolbar's start, cut in the middle, before the page count.
- **Library**: tile captions, demo labels and the guidance in Copy prompt and the `.md` pages cut to cheat-sheet length, with units on every number. App Shell's guidance is one rule per line, from about 1,000 words to 750.
- **Blocks**: each block's caption fits its page's title line, and the full list of its parts opens its guidance in Copy prompt and the `.md` page.

### New

- **Pulse**: what an assistant is doing right now, in seven states (idle, listening, thinking, searching, speaking, done, error), at `20px`, `28px`, `64px` or any size. From `48px` up the Orb sits in an air of dots that its breathing pushes outward as a ripple; the air pulls into a tight band while the assistant works and drifts loose at rest. Below `48px` it is a ball of dots. Takes a voice `level`, reads a label to screen readers on each change, and stops off screen, in a hidden tab and under reduced motion.
- **Screen Stage**: shows a real screen at its true size, scaled and cropped like a window, in a square tile (`440px` design width) or a wide stage (`920px` by `600px`), with Day and Night pictures. As a link, a bar with the name and an open button rises on hover in `150ms`; touch screens show it at rest. `ScreenStageBar` is the bar on its own. Keyboard focus is a soft `1px` line `2px` outside.
- **Portfolio home**: a site block for one person's front page: a `440px` column with the Orb, name and role, bio and links, then each project as a Screen Stage.
- **Project page**: a site block for one project: name, role, client and year, a wide Screen Stage, the story in two parts, two close-ups, results and the next project.

### Fixed

- **Portfolio home** and **Project page**: the installer now adds their demo screen pictures to the app's `public/blocks/portfolio` folder, so they show as on the site. `npx antonio-ui update` adds them to apps that already have the blocks. A picture the app already has is never replaced.
- **Screen Stage**: a picture that does not load leaves an empty window instead of a broken image.
- **Checkbox** and **Radio**: checked and invalid now keep the red edge in Day as well as Night, as the Switch does.
- **Sheet**: no shadow, matching Dialog, Alert Dialog and Drawer: the scrim and the edge set it apart.
- **Toast**, **Chart** tooltip and floating **Sidebar**: the paper shadow instead of a stock shadow.
- **Tabs**: the moving indicator takes the thumb shadow, like the Slider thumb.
- **Tooltip**: glass with its border only, no shadow.
- **Navigation Menu**: the indicator drops its shadow. The inset **Sidebar** panel takes an edge instead of a shadow.
- **Dialog** and **Alert Dialog**: fade only over the scrim, no scale from the screen centre. In `150ms`, out `100ms`, as a transition, so a dialog reopened mid-close reverses from where it is.
- **Popover**, **Tooltip**, **Select**, **Combobox**, **Hover Card**, **Context Menu** and the other popups that grow from their trigger: reopened while closing, they turn back from where they are instead of starting over. Lightbox and Navigation Menu too.
- **Sheet**: leaves in `200ms` instead of `300ms`, and its scrim in `100ms`. New `--duration-leave` (`200ms`): something that travelled in on `300ms` leaving.
- **Toast**: leaves in `200ms`, quicker than it arrives, fading over the last `100ms`.
- **Hover Card**: waits `300ms` before the first card opens; while one is open and for `400ms` after, the next opens at once, as Tooltip does. **App Shell**'s folded sidebar flyout follows.
- **Navigation Menu**: moving between items, the panel takes its new place at once; only its size and content move.
- **Button**, **Badge**, **Toggle**, **Accordion**, **Input OTP**, **Dropdown Menu**, **Navigation Menu** and **Sidebar**: transitions name their properties instead of `transition-all`.

## 5 December 2026

Version 3.0.0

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

- **Installer**: `npx antonio-ui update` lists the pieces António has changed since the app added them, says what changed in each, and updates the ones the app did not edit. `--check` only looks, `--yes` skips the question, and `--replace` keeps the app's copy in `.antonio-backup` first.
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
- **Agent skill**: opens with a five step "Before you build a screen" checklist and the 13 composition rules with their checks; /llms.txt carries them too.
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
- **Right panels**: kind G edits its Properties in an Inspector, Beach as text and Instructor as a choice; a past lesson shows them read only.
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

# Exact text, pages 1 to 6 (from Rui's corrected Figma frames, 2 Dec)

How to read: `*` means medium weight. Names in backticks are Geist Mono. ` | ` joins texts that sit in one row, ` ; ` separates rows. Numbers, hex values and use counts in tables are NOT listed in full: read them from the code at build time. Jobs, captions, rules and notes are exact copy. Demo contents are in reading order; the PNG shows the layout.

=== colour
Title: Colour
Intro: One warm grey scale, 50 to 990, and roles that point into it. Colour only ever means something: red is danger, green, amber and blue are status, cobalt says look here.
Facts (right of intro, label over mono value): Scale | 23 steps ; Roles | 38 ; Night ceiling | 300 #e2e2e1

## In a real piece
Caption (right): A booking card, as shipped. Hover a role to find it in the card.
Left list lead: 15 roles, 1 accent, 3 status inks. Everything else is grey.
Left list rows (swatch, mono name, mono Day hex): background, card, foreground, muted-foreground, primary, primary-foreground, secondary, muted, selected, border, input, success-ink, warning-ink, destructive-ink, cobalt
Card: *Lisbon, 3 nights | *New (cobalt tag) | Fri 12 to Mon 15 December, 2 guests | rows: *Casa do Rio | *Confirmed | *€ 420 ; Alfama Loft | *Pending | € 365 ; Baixa Rooms | *Cancelled | € 290 | *Note for the host | field: Arriving after 22:00 | buttons: *Change dates (Secondary) | *Pay € 420 (Primary)

## Scale
Caption: The same 23 steps in Day and Night. A dot marks a step a role points to in the current mode. Click to copy.
Strip: 23 swatches, mono step number under each, a dot under steps a role uses.
Under: Roles point into the scale. Hover a step to see which roles use it, in Day and in Night.

## Roles
Caption: Use the role, never the step. Day and Night values are computed from globals.css; uses are class and var() references in src/components and src/app.
Columns: Token | Job | Day | Night | Uses
Group Surfaces: --background: The page, and text on a dark fill ; --card: Cards, the same as the page ; --popover: Menus, selects, tooltips: paper ; --sheet: The app panel inside App Shell ; --sidebar: Sidebars, set apart by a border only
Group Text: --foreground: Body text, titles, icons ; --muted-foreground: Hints, descriptions, secondary data ; --primary-foreground: Text on Primary
Group Fills: --primary: The one strong button per view ; --secondary: Secondary buttons, quiet badges ; --muted: Hover, tab lists, read-only fields ; --selected: Selected and pressed, a step above hover ; --popover-accent: Hover inside a menu ; --popover-selected: Chosen row inside a menu ; --track: Empty part of Progress and Slider, Skeleton ; --range: Filled part of the Slider
Group Edges and focus: --border: Dividers, card and table edges ; --input: Field edges ; --control-edge: Quiet edges on controls ; --mark-edge: Checkbox, Radio, off Switch: 3:1 ; --popover-border: The paper edge ; --ring: Keyboard outline ; --field-focus: A focused field's edge ; --halo: The soft ring outside a focused field
Group Status: --destructive: Danger: tints, edges, invalid rings ; --destructive-ink: Red text on a red tint ; --success: Success: dots, tints ; --success-ink: Green text on a green tint ; --warning: Warning: dots, tints ; --warning-ink: Amber text on an amber tint ; --info: Info: dots, tints, text ; --cobalt: Look here, nothing is wrong: today, New
Group Charts and overlay: --chart-1: Series 1, lightest ; --chart-2: Series 2 ; --chart-3: Series 3 ; --chart-4: Series 4 ; --chart-5: Series 5, strongest ; --scrim: Dims the page behind Dialog and Sheet

## Contrast
Caption: Computed from the shipped values for the pairs António actually puts together. Text needs 4.5:1, edges that carry meaning need 3:1.
Columns: Pair | Tokens | Day | Night | Level
Rows (sample chip "Aa" or an edge box, name, mono tokens; ratios and level computed): Body text: foreground on background ; Hint on the page: muted-foreground on background ; Hint on a hover fill: muted-foreground on muted ; Primary button: primary-foreground on primary ; Secondary button: foreground on secondary ; Menu row: foreground on popover ; Error message: destructive-ink on background ; New tag, today: cobalt on background ; Info text: info on background ; Checkbox edge: mark-edge on background (3:1 for edges) ; Focused field edge: field-focus on background (3:1 for edges) ; Keyboard outline: ring on background (3:1 for edges) ; Divider: border on background (Decorative) ; Destructive badge: destructive-ink on destructive 10% ; Success badge: success-ink on success 10% ; Warning badge: warning-ink on warning 10%

## Do and don't
Caption: Colour is a signal. Spend it on the one thing that needs it.
Both cards: *Payment failed | Your card was declined. Nothing was charged. | *Declined | *Visa 4242 | *Cancel | *Try again
Do: Grey does the layout. Red appears once, as ink on a tint, where the problem is.
Don't: Red title, blue text, solid status fills and a cobalt button: four signals, none of them wins, and white on cobalt is not a role.

## Rules
1 Use the role token, never a scale step or a hex. Roles are what change in Night.
2 One Primary per view. Everything else is Secondary, Ghost or Outline.
3 Status text uses its -ink token on a 10 percent tint of its colour. Solid status fills are not part of the system.
4 Cobalt is never a button and never an error. It marks today and new things, nothing else.

=== type
Title: Type
Intro: Inter for words, Geist Mono for code. Two weights, 400 and 500. Ten styles exist, but app screens are built from two sizes, 13 and 12; the rest are for titles, figures and heroes.
Facts: Faces | Inter, Geist Mono ; Weights | 400, 500 ; Body | 13/16

## In a real piece
Caption: A bookings page header, two stat cards and a table. Hover a style to find it.
Left lead: 6 styles, 2 weights, 1 colour step for secondary text.
Left rows (mono size, *name, spec right): 12 Small 12/16, 400 ; 12 Small medium 12/16, 500 ; 13 Body 13/16, 400 ; 13 Medium 13/16, 500 ; 20 Page title 20/28, 500 ; 24 Figure 24/32, 500
Piece: Bookings (Page title) | December, all properties | stat card: Revenue | € 12,480 (Figure) | Up 8% on November | stat card: Nights | 214 (Figure) | 31 still to confirm | table head: *Guest | *Nights | *Total | rows: *Inês Carvalho | *Paid | 3 | € 420.00 ; *Margarida Sousa Albuquerque de Vasconcelos (truncates) | *Draft | 11 | € 1,815.50 ; *Tom Hughes | *Due | 2 | € 289.00

## Styles
Caption: Every style in globals.css and the classes that make the rest. Uses count class strings in src. Click a class to copy it.
Columns: Style | Size | Weight | Class | Job | Uses
Rows (name set in its own style): Small, 12/16, 400, text-xs: Hints, captions, table meta ; Small medium, 12/16, 500, text-xs font-medium: Badges, small buttons ; Body, 13/16, 400, text-sm: Everything you read in the app ; Medium, 13/16, 500, text-sm font-medium: Labels, buttons, card titles ; Title, 16/24, 500, text-base font-medium: Dialog and sheet titles ; Heading, 18/24, 500, text-heading: Page headings in Blocks ; Page title, 20/28, 500, text-xl font-medium: Page header title ; Figure, 24/32, 500, text-2xl tabular-nums: Stat cards, totals ; Display, 32/36, 500, text-display: Marketing heroes, -0.02em ; Display large, 40/40, 500, text-display-lg: The one hero line

## Faces
Card 1: *Inter | `--font-sans` (right) | Aa at Display large (40) | ABCDEFGHIJKLMNOPQRSTUVWXYZ / abcdefghijklmnopqrstuvwxyz / 0123456789 € £ % & ( ) ? ! / ã ç é õ ü ß ø | Words: every label, title and paragraph. Latin and Latin extended, 400 and 500 only.
Card 2: *Geist Mono | `--font-mono` | mono Aa at 40 | mono: ABCDEFGHIJKLMNOPQRSTUVWXYZ / abcdefghijklmnopqrstuvwxyz / 0123456789 { } [ ] < > = / / --size-row: 28px; (read the value from the code) | Code, tokens and keyboard keys. 15 uses of font-mono, all in code blocks, Kbd and token labels. (count from code)

## Numbers
Caption: Anything that is counted, priced or compared uses tabular figures.
Two boxes, each right aligned figures at 24: € 1,111.11 / € 888.80 / € 11,171.10 / € 40.00
Under box 1: Proportional, the Inter default. The ones are narrow, so columns wobble.
Under box 2: `tabular-nums` then: Every figure is one width, so columns line up and live values do not jitter. 75 uses. (count from code)

## Truncation
Caption: Long text gives way, the layout does not. Truncate in rows; never wrap a button or a tab.
Card 1 title: One line, full text on hover | demo: Margarida Sousa Albuquerque de Vasconcelos | € 1,815, with the Tooltip open showing the full name | `TruncateLine` | When cut, a Tooltip shows the rest and the line joins the Tab order.
Card 2 title: A few lines, then Show more | demo: Late check in is fine, the key box code is in the message from Sunday. Parking is on the street after 19:00, and the lift is on the left. | *Show more | `Truncate lines={2}` | Show more appears only when the text is longer.
Card 3 title: Never inside a control | demo tabs: *Upcoming | *Checked in | *Cancelled | `truncate` | 58 uses, all on rows and names. Buttons and tabs keep their full label. (count from code)

## Do and don't
Caption: Hierarchy comes from weight and colour, not from size, case or more weights.
Do card: *Cancel booking | Inês will get a full refund of € 420.00 within 5 days. | *Keep it | *Cancel booking (destructive)
Do: Title at 13 medium, the description in muted 13, buttons at 13 medium. One size does it.
Don't card: CANCEL BOOKING at 20 bold caps with tracking | the same sentence at 15 with bold and italic words | Keep it | *Cancel booking
Don't: Three sizes, four weights, caps with tracking and italics inside a card. The eye has nowhere to land, and 600, 700 and 800 are not loaded.

## Rules
1 Use 13 for reading and 12 for meta. Reach for a bigger style only for a page title, a figure or a hero.
2 Two weights. 500 marks what you act on or scan for; 400 is everything else.
3 Secondary text is muted-foreground, never a smaller size of the same thing.
4 Tabular figures for anything in a column or anything that changes live.

=== size
Title: Size
Intro: Four control heights. 28 is the default, and everything in one row shares it. Every other fixed size has a name, so a density mode can change it in one place.
Facts: Default | 28, h-7 ; Heights | 20, 24, 28, 32 ; Named | 24 tokens

## In a real piece
Caption: Measured from the page. Hover a height to see what shares it.
Stage, three groups, each control followed by a redline tag with its measured height:
Button, four heights: *Extra small 20 | *Small 24 | *Default 28 | *Large 32
One row of controls shares 28: input "Search bookings" 28 | select "December" 28 | *Filter button with icon 28 | icon button (more) 28
Rows and marks: open menu (label Booking, rows Edit, Duplicate) row 28 | tabs *Day *Week 28 | Switch 18 | Checkbox 16

## Control heights
Caption: Buttons, inputs and tabs come in these four. Uses count the h class in src.
Columns: Height | Class | Step | Job | Uses
20, h-5, xs: Inline actions inside a row or a chip ; 24, h-6, sm: Toolbars, table headers, dense panels ; *28, h-7, default: Buttons, inputs, selects, tabs, nav items. Start here. ; 32, h-8, lg: The one main action on a sparse page ; 36, 40 (in destructive-ink), h-9, h-10, none: Not a control height. Avatars and tiles only.

## Named sizes
Caption: Read with the variable form, h-(--size-row). Click to copy.
Columns: Token | Value | Job | Uses
Group Pieces: --size-row: A row in a menu, select, combobox or list ; --size-row-label: A menu's group label ; --size-pill: Header tabs, view switch, Slider value tag ; --size-thumb: Long side of the Slider thumb ; --size-tick: Slider major tick, Stepper mark ; --size-step: Stepper, one mark to the next ; --size-beak: Tooltip beak width ; --size-beak-tuck: How far the beak tucks under ; --size-tooltip-y: Tooltip padding on one line ; --size-tooltip-y-stacked: Tooltip padding, stacked ; --size-focus: Keyboard outline width
Group Page and stages: --size-page: Page content width ; --size-page-gutters: Page width plus px-6 gutters ; --size-library-nav: Library side nav ; --size-aside: App Shell aside ; --size-tile: Library tile ; --size-tile-lg: Library tile, large ; --size-stage: Specimen stage width ; --size-stage-block: Block stage height ; --size-stage-offset: Stage offset ; --size-stage-min: Stage minimum ; --size-code-panel: Code panel width ; --size-code-block: Code block height ; --size-breadcrumb-section: Kept, since tokens are never removed

## Hit targets
Caption: Small marks get a bigger invisible area, so they are easy to hit without looking bigger.
Card 1 (Checkbox with its hit area outlined in cobalt dashes): *Checkbox then mono: 16 seen, 40 by 32 hit | `after:-inset-x-3 after:-inset-y-2`
Card 2 (Switch, same outline): *Switch then mono: 32 by 18 seen, 56 by 34 hit | The same invisible after: area. Radio does it too.
Card 3 (icon button): *Icon button then mono: 28 by 28 | Above the 24 minimum of WCAG 2.2. Below 44, so on touch keep 8 between targets.

## Density
Two boxes, each an open menu: Move to | Lisbon | Porto | Faro
Under 1: `--size-row: 28px` As shipped. Rows share the 28 of the controls, so a row and a button line up.
Under 2 (rows drawn at 26): `--size-row: 26px` A compact density is one token away: every menu, select and combobox row follows.

## Do and don't
Caption: Controls that sit in one row are one height.
Both: input Search | select All | *New booking
Do: Input, select and button at 28. Their text and edges line up across the row.
Don't (input 32, select 24, button 36): 32, 24 and 36 side by side. The baselines drift, and 36 is not a control height.

## Rules
1 Start at 28. Go to 24 or 20 only inside dense panels, and to 32 only for the one main action.
2 Everything in one row is one height.
3 A fixed size that is not a control height gets a --size token with its job, never a number in a class.
4 Small marks keep their after: hit area. Do not remove it to fix a layout.

=== corners
Title: Corners
Intro: Three radii do the work: 4 for marks, 6 for controls and rows, 12 for anything that holds them. When one sits close inside another, the outer corner is the inner corner plus the padding.
Facts: Working | 4, 6, 12 ; Tokens | 10 plus full ; Nesting | outer = inner + pad

## In a real piece
Caption: A menu, a field row and a card, as shipped. The tags are read from the computed corner. Hover one.
Stage: open menu (label View; checkbox rows Show weekends with Kbd W, Show cancelled with Kbd C; separator; row Go to today with Kbd T) tags 12 on the menu, 6 on a row | input "Guest name" tag 6 | *Add guest button tag 6 | Checkbox tag 4 | Kbd ⌘K tag 4 | Switch tag 6 | Radio tag full | tag *Paid tag 6 | Avatar IC tag full | card: *Casa do Rio | 3 nights, € 420 tag 12

## Every radius in the code
Caption: From globals.css. Uses count rounded classes in src/components and src/app. Click a token to copy.
Columns: (corner drawing) | Token | px | Where | Note | Uses
--radius-xs: Chart bars, input group addons, link focus ; --radius-sm: Marks: Checkbox, Kbd, Switch knob, tooltip ; --radius-thumb: Slider and Image Compare thumbs ; --radius-md: Rows, menu items, tabs, chips, sidebar items ; --radius-lg: Button, Input, Button Group, Toggle Group (note: Reads --radius, the same as md) ; --radius-panel: The site shell's panel (note: Reads --radius) ; --radius-xl: Card, Dialog, menus, Command, Lightbox ; --radius-2xl: Library miniatures and one scratch page only (note: Not in components/ui) ; --radius-3xl: Nothing (note in destructive-ink: Unused) ; --radius-4xl: Nothing (note in destructive-ink: Unused) ; rounded-full, 9999: Avatar, Radio, Slider track, dots

## Nesting
Caption: The rule only bites when the gap is small, as in menus, segmented controls and grouped buttons.
Box 1: menu with row "Show weekends", tags 12 outer, 6 padding, 6 inner | 12 = 6 + 6. Menu, rounded-xl p-1.5, around a rounded-md row. The two curves run parallel.
Box 2: same menu with a 12 row inside | 12 inside 12. The inner curve is too round for the gap, so the corner pinches.
Box 3: card with field "Guest name" | Past 8, it stops mattering. A card's p-5 is wide enough that a 6 field inside it reads on its own.

## Do and don't
Both: menu rows Rename | Duplicate | Delete (with icons)
Do: A 12 menu with 6 padding and 6 rows. Hover and selection marks fit the menu's curve.
Don't (menu corner 4, pill rows): A 4 menu with pill rows. The inside is rounder than the outside, and full is for avatars and dots.

## In the code
a --radius-md, --radius-lg and --radius-panel all read --radius. Button and Input (rounded-lg) and rows (rounded-md) are still one corner under two names.
b --radius: 0.375rem is the one source. Change it and md, lg, panel, xl and 4xl follow.
c Button xs and sm clamp with rounded-[min(var(--radius-md),10px)] and 12px, 10 places. Both resolve to 6, so the clamp does nothing today.
d --radius-3xl and --radius-4xl have no uses. 2xl appears only in Library miniatures and a scratch page.

## Rules
1 Pick by job: 4 for a mark, 6 for a control or a row, 12 for a container.
2 Close nesting adds up: outer equals inner plus padding. A 6 padded menu around 6 rows is 12.
3 Full is for things that are round by nature: avatars, radios, dots, tracks. Never a button.
4 Do not add a radius. If 4, 6 and 12 do not fit, the piece is in the wrong family.

=== spacing
Title: Spacing
Intro: A short scale on a 4px base. Every step has a job, so gaps repeat and pages line up without measuring.
Facts: Base | 4px ; Steps | 11 ; Class | gap-2 is 8px

## Scale
Caption: Hover a step to see where it lives. Click to copy.
One bordered row of 11 equal cells. Each: a bar as wide as the step, then *px value with mono class number right, then the job.
2px 0.5 Label to hint ; 4px 1 Title to text ; 6px 1.5 Icon to label ; 8px 2 Label to control ; 10px 2.5 Inside controls ; 12px 3 Field to field ; 16px 4 Inside a set ; 20px 5 Card padding ; 24px 6 Group to group ; 40px 10 Section to section ; 64px 16 Around sections
Under: The step is the class number: gap-2, p-2 and --spacing(2) are all 8px. (the three names in mono)

## In a real piece
Caption: Card, Field, Input, Switch and Button, as shipped. The redlines are measured from the page, not drawn.
Left lead: 13 gaps, 7 of 11 steps, none off the scale. (count from the measured piece)
Left rows (mono step, *job, places under it, a bar right): 2 Label to hint, 1 place in this card ; 4 Title to description, 1 place ; 6 Button to button, 1 place ; 8 Label to control, 2 places ; 10 Inside the input, 1 place ; 12 Field to field, 2 places ; 20 Card padding, Between card parts, 5 places
Stage card: *Notifications | Choose what reaches you, and when. | *Email | input rui@antonio.design | *Digest | select Weekly, on Monday | *Mentions only + Switch on | Skip the rest of the thread. | *Cancel | *Save, with a redline and tag on every gap (20, 4, 20, 8, 10, 12, 8, 12, 2, 20, 6, 20)
Hover state (see spacing-hover-8-day.png): hovering the 8 row or the 8 step turns its redlines and tags cobalt, tints the two 8 gaps cobalt, and marks the row selected; the other redlines stay grey.

## Vertical rhythm
Caption: Each level down the page takes a smaller step, so nesting reads without dividers.
Left rows: 40 Section to section, gap-10 in Pricing, Steps, Footer ; 24 Group to group, gap-6 in App Shell content ; 16 Legend to its fields, gap-4 in FieldSet ; 12 Field to field, gap-3 in the Settings block ; 8 Label to control, gap-2 in Field
Stage: *Account | Profile | *School name | Maré Ericeira | *Contact email | ericeira@mare.pt | Sessions | MacBook Pro, Lisbon | This device | Billing (fading out) | Pro, yearly | Renews 1 March, with redlines 24, 16, 8, 12, 24, 16, 40

## Do and don't
Caption: Off scale values and padding stacked on padding are the two ways gaps drift.
Do card: *Name | Rui Simões | *Role | Designer, redlines 20, 8, 12
Do: Steps from the scale: 20 inside the card, 12 between fields, 8 from label to control.
Don't card, redlines in destructive with the stacked padding tinted: 36, 14, 18
Don't: 14 and 18 are off the scale, and a padded wrapper inside a padded card makes 36, which nothing else uses.

## Rules
1 Use a step, never a value between steps. If nothing fits, the layout is asking for a different step, not a new one.
2 Space comes from the parent. Use gap on the container, not margins on the children.
3 Pad once. A card's padding is the only inset; what sits inside it adds none.
4 Related things sit closer than unrelated things. When in doubt, go one step down inside and one step up outside.

=== layout
Title: Layout
Intro: One shell for every page: a sidebar, a panel, and the page inside it, never wider than 1280. Five breakpoints, all Tailwind's own; md is the one that changes the shell.
Facts: Page | 1280 ; Gutters | 16, 40 from md ; Sidebar | 256 from lg

## The shell
Caption: This page, at half size, from site-shell.tsx. Hover a region.
Left lead: At 1440 the panel is 1136 wide and the page fills it. The 1280 cap binds from a 1666 window.
Left rows (*name, mono value): Shell p 12, gap 24 ; Sidebar 256 ; Panel 1136, r 6 ; Header pt 40, pb 15 ; Content pt 24, pb 40 ; Gutters 40 a side ; Page max 1280
Stage: a half size wireframe of this shell (sidebar with grey bars, panel, header bars, a page box), tags 12, 256, 24, 40, 40, max 1280

## Regions
Caption: Click a class string to copy it.
Columns: Region | Classes | Job (class strings read from site-shell.tsx)
Shell: 12 around, 24 between the sidebar and the panel, from md ; Sidebar: Hidden below md, a 28 rail from md, 256 from lg ; Panel: The one surface. 6 corner and a border from md, edge to edge below ; Header: Breadcrumb and search. Its border shows only once the page scrolls ; Content: 16 gutters on phones, 40 from md ; Page: 1280 at most, centred. Binds from a 1666 window ; Gutter: 40 a side from md, 16 below

## Breakpoints
Caption: Tailwind's defaults; globals.css sets no --breakpoint. Uses count the prefix in src. md does most of the work.
A ruler with ticks: sm 640, md 768, lg 1024, xl 1280, 2xl 1536, cap 1666
Columns: Prefix | From | What changes | Uses
sm: 640 Grids go to 2 and 3 columns, dialog footers to a row ; md: 768 The sidebar rail and shell padding appear; 40 gutters ; lg: 1024 The full 256 sidebar ; xl: 1280 One use, a label in the site header ; 2xl: 1536 No uses ; @md/ @2xl/ 448, 672 Container queries on named containers: Field Group, Card header, Page header

## Other widths
Columns: Surface | Width | Classes | Uses
*Site pages 1280 max-w-(--size-page) ; *Blocks, marketing 1152 max-w-6xl px-6 py-16 md:py-24 ; *App Shell content fluid gap-6 p-6 md:p-8 ; *App Shell aside 360 w-(--size-aside) ; *Library nav 262 w-(--size-library-nav) ; *Phone nav 288 Sheet w-72 p-3

## Do and don't
Caption: The page width is also a reading width.
Both: *House notes | Late check in is fine. The key box code is in the message from Sunday, and parking is on the street after 19:00. The lift is on the left as you come in, and the flat is on the third floor, the door with the blue tiles.
Do (text in a narrow column): Long text sits in a column of about 60 to 75 characters, even when the page is wide.
Don't (text across the box): A paragraph run to the full panel. Lines this long lose the reader at every return.

## In the code
a The header pads with pb-2.75 and md:pb-3.75, 11 and 15. With its 1px border they make 12 and 16, but the numbers are off the scale.
b Two nav widths: the site sidebar is lg:w-64, 256, and the Library nav is --size-library-nav, 262.
c Blocks use max-w-6xl, 1152, a stock width, not a --size token.
(The frame's old note about a missing Layout page is dropped: the page exists.)

## Rules
1 Every page sits in max-w-(--size-page), centred. Never set a page width by hand.
2 Gutters come from the shell: 16 on phones, 40 from md. A page adds none.
3 Use md for shell changes and container queries for pieces. A piece should not know the window.
4 Below md the sidebar is a Sheet. Nothing else moves off screen.

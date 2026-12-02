# Exact text, pages 7 to 12 (from Rui's corrected Figma frames, 2 Dec)

How to read: same as TEXT-1.md. `*` medium weight, backticks Geist Mono, ` | ` one row, ` ; ` separate rows. Numbers, ratios and use counts are read from the code at build time. Each page opens with: title, intro, then the facts block on the right (label over mono value). Section captions sit on the right of the section title.

=== states
Title: States
Intro: Tone shifts only: hover is one step, selected is two. No edges or rings, except keyboard focus and an invalid field.
Facts: Hover | one tone step ; Selected | --selected ; Disabled | 50%

## Buttons
Caption: Every variant, every state. Hover a column to compare it down the page.
Columns: Rest | Hover | Pressed | Focus, keyboard | Disabled | Loading
Rows (real Button in each state): *Primary Save ; *Secondary Export ; *Outline Filter ; *Ghost Share ; *Destructive Delete. Loading shows the Spinner before the label.

## Fields
Caption: Fields add the two states buttons do not have: invalid and read-only.
Columns: Rest | Focus | Invalid | Disabled | Read-only
*Input: placeholder Guest name | Inês with caret | ines@ | Inês Carvalho | BK-20931
*Select: December | December | Pick a month | December | December
*Message: Shown under the field | No message on focus | Enter a full email address (destructive-ink) | Hint stays muted | No edge, still selectable

## Tabs, links, rows and switches
Columns: Rest | Hover | Selected | Focus, keyboard | Disabled
*Tab: Week ; *Link: House rules (underlined; selected is medium, no underline) ; *Row: folder icon + Lisbon (selected is medium on the selected fill) ; *Switch

## How each state is made
Caption: Uses count the variant in src. Click to copy.
Columns: State | Class | What it does | Uses
*Hover | `hover:bg-muted, hover:bg-tint-*` | One step of tone. Filled pieces mix 5% toward foreground with bg-tint-*.
*Pressed | `active: translate-y-px` | Buttons drop 1px. Toggles that stay pressed use --selected.
*Selected | `bg-selected` | A step stronger than hover, so hover on a selected row still reads.
*Focus | `focus-visible:` | The only edge a state adds. Keyboard only; see Focus.
*Disabled | `disabled:opacity-50` | Half opacity and no pointer. Nothing else changes.
*Invalid | `aria-invalid:border-destructive` | Red edge plus a 3px red ring at 20%, 40% in Night, and a message in destructive-ink.
*Loading | `aria-busy + Spinner` | Only SearchInput and Toast have it. Button has no loading state.
*Read-only | `read-only:` | No style in Input. Shown here as a proposal: muted fill, no edge.

## Do and don't
Do box: rows *Lisbon (selected) | Porto (hover) | Faro
Do: Selected is a tone and a weight, hover one step lighter. The row never moves.
Don't box: Lisbon on a solid Primary fill | *Porto with a 1px edge | Faro
Don't: A solid fill for selected and a 1px edge for hover. Both shout, and the edge looks like focus.

## Rules
1 A state changes tone, never size, position or weight, except selected, which may go to 500.
2 Only keyboard focus and invalid draw an edge. Hover never does.
3 Disabled is opacity 50 and no pointer. Do not grey out text by hand.
4 Keep the label when loading. The spinner takes the icon's place, so the button keeps its width.

=== focus
Title: Focus
Intro: Keyboard only, never after a click. One outline for things you press, one darker edge for things you type in, and the order follows the page.
Facts: Width | 1.5, --size-focus ; Offset | 1 ; Colour | --ring

## In a real piece
Caption: A dialog with the Email field focused. Numbers are the Tab order, read from the DOM. Hover one.
Left lead: 6 stops, top to bottom, left to right. Nothing is skipped and nothing jumps.
Left rows (number, *name, kind right): 1 Close, Outline ; 2 Name, Field ; 3 Email, focused now, Field ; 4 Can issue refunds, Outline ; 5 Cancel, Outline ; 6 Send invite, Outline
Stage dialog: *Invite a co-host | They can see bookings and message guests. | close button | *Name | Rui Simões | *Email | rui@ with caret and the field focus edge | Checkbox checked + Can issue refunds | *Cancel | *Send invite, with a small number tag on each stop

## Three indicators
Caption: From the Focus E block in globals.css. It sits outside any layer, so it wins over the stock ring utilities.
Card 1 demo: *Export button | Checkbox with the outline | *Week tab | *Outline | Buttons, links, Checkbox, Radio, Switch, tabs. 1.5 solid ring, 1 away from the edge. | `outline: var(--size-focus) solid var(--ring)`
Card 2 demo: input Inês Carvalho focused | *Field | Input, Textarea, Select, Input Group, Combobox. The edge darkens to field-focus and a soft 3px halo grows outside. | `border-color: var(--field-focus); ring: var(--halo)`
Card 3 demo: table row BK-20931 | Inês Carvalho | € 420 with the inside outline | *Row | A clickable table row. The same outline, drawn inside so the table frame never clips it. | `outline-offset: calc(var(--size-focus) * -1)`

## Contrast
Caption: A focus indicator needs 3:1 against what is next to it.
Columns: Indicator | Tokens | Day | Night | WCAG 2.2, 1.4.11
*Outline on the page | `ring on background` | Passes 3:1 ; *Outline on a hover fill | `ring on muted` | Passes 3:1 ; *Field edge | `field-focus on background` | Passes 3:1 ; *Unfocused Checkbox edge | `mark-edge on background` | Passes 3:1 ; *Halo | `halo, 9%` | Decorative, the edge carries it

## Overlays trap focus
Caption: Dialog, Alert Dialog, Sheet and Drawer are modal: focus moves in, stays in, and goes back. App Shell's phone nav does the same with its own trapTab.
Stage (a dimmed page under a scrim): *Co-hosts heading, grey text bars, *Invite button top right | dialog: *Invite a co-host | field rui@ | *Cancel | *Send invite | Tab from the last control wraps to the first. Shift Tab wraps back.
Three mono notes on the stage: 1 Opens: focus moves into the dialog ; 2 Tab stays inside ; 3 Esc or Cancel: focus returns to Invite

## Do and don't
Both: *Export | After a click ; *Export | After Tab
Do (ring only after Tab): focus-visible: the ring appears for the keyboard and stays away for the mouse.
Don't (cobalt glow after a click, nothing after Tab): A cobalt glow on click, and outline: none with nothing in its place for the keyboard.

## Rules
1 Use focus-visible, never focus. A click should not leave a ring behind.
2 Never remove the outline without a replacement that reaches 3:1.
3 Tab order is DOM order. Do not use a positive tabindex to fix a layout.
4 An overlay takes focus on open, keeps it while open, and returns it to the trigger on close. A confirm puts it on Cancel.

=== marks
Title: Marks
Intro: One solid square mark, one ring, one Switch. Off is an edge, on is a Primary fill, and the Switch is the only mark that acts by itself.
Facts: Checkbox | 16, r 4 ; Radio | 16, round ; Switch | 32 by 18

## In a real piece
Caption: A notifications card. Hover a mark.
Left lead: A Switch that acts now, a parent Checkbox showing some, and a Radio pair, saved together.
Left rows (*name, note right): Switch, off: Applies at once ; Checkbox, indeterminate: Some children chosen ; Checkbox, checked: Saved with the form ; Checkbox, unchecked: Edge only, mark-edge ; Radio: One of a few, saved with the form
Stage card: *Notifications | Choose what reaches you, and when. | *Pause everything + Switch off | Takes effect now, no need to save | separator | indeterminate Checkbox *Booking emails | 2 of 3 | children: New bookings (checked), Cancellations (checked), Reviews (unchecked) | *Send them | Radio As they happen (on) | Radio Once a day, at 08:00 | *Cancel | *Save

## Every state
Caption: Disabled is 50%. Invalid adds a red edge and a 3px red ring; once checked, the edge stays Primary and only the ring says it.
Columns: Off | On | Indeterminate | Focus | Disabled | Invalid | Invalid, on
Rows: *Checkbox ; *Radio (Indeterminate: None) ; *Switch (None) ; *Switch sm (None)

## Anatomy
Columns: Mark | Size | Corner | Made of
*Checkbox | `16, check 14` | `rounded-sm, 4` | `mark-edge` edge at 3.95:1 Day, 3.57:1 Night; on is a primary fill with a primary-foreground CheckIcon or MinusIcon
*Radio | `16, dot 8` | `rounded-full` | The same edge; on is a primary fill with an 8 primary-foreground dot
*Switch | `32 by 18, thumb 16` | `rounded-md, thumb rounded-sm` | Off is a mark-edge track with a background thumb, muted-foreground in Night. On is primary. Grows to 1.035 on hover, 320ms
*Switch sm | `24 by 14, thumb 12` | `size="sm"` | Dense rows and table cells only

## Switch or Checkbox
Card 1: *Switch: it happens now | *Instant booking + Switch on | Guests book without asking first | A setting that applies the moment it flips, like a light switch. No Save button anywhere near it.
Card 2: *Checkbox: it happens on Save | checked Checkbox + I agree to the house rules | A choice that is part of a form, a consent, or picking items from a list. It does nothing until the form is sent.

## Do and don't
Both cards: *Cancel booking | Refund the cleaning fee | Block these dates | *Back | *Cancel booking (destructive)
Do (Checkboxes left of the labels): Checkboxes in a form that only acts on the button.
Don't (Switches right of the labels): Switches in a form. They look like they acted already, then the user wonders if Back undoes them.

## Rules
1 A Switch acts at once. If there is a Save button, use a Checkbox.
2 A parent Checkbox shows indeterminate when some, not all, children are on. Clicking it turns them all on.
3 Radios for two to five choices you can see at once. More than that is a Select.
4 Marks keep their 16 size and their hit area. Put the label on the right and make it clickable too.

=== icons
Title: Icons
Intro: One icon set, drawn on a 16 grid, strokes always 1px at any size. 228 icons live in icons.tsx; import them by name, never paste an svg. (count from code)
Facts: Icons | 228 ; Grid | 16 ; Stroke | 1, non-scaling

## Every icon
Caption: Rendered from icons.tsx, not redrawn. 8 have no references: Coffee, CreditCard, ExternalLink, LayoutDashboard, Lock, LogIn, Mail, Volume. (list from code)
Row: search field "Search 228 icons" | 228 icons | right: Click to copy the component. Numbers are references in src, imports included.
Grid: 11 tiles a row at the 1054 column, each tile a 16 icon over its name without "Icon", truncated. Keep the existing icon browser's behaviour (search, copy).
Empty state: No icon by that name. Ask for one rather than drawing it inline.

## Sizes
Caption: The stroke stays 1px as the icon grows: the Icon base sets vector-effect non-scaling-stroke.
Five cells in one bordered row, the calendar icon at each size, the 16 cell on the muted fill: 12 `size-3` Extra small buttons, 6 explicit uses ; 14 `size-3.5` Menu rows, small buttons, the Checkbox check, 19 explicit uses ; 16 `size-4` The default: buttons, inputs, nav, 40 explicit uses ; 20 `size-5` Brand Mark lg, Foundations art, 4 explicit uses ; 24 `size-6` Feature Grid in Blocks, 2 explicit uses

## With text
Card 1 demo: *Export button with icon, redlines | *In a button | 16 at 6 from the label, centred on the 28 height. The side with the icon pads 8 instead of 10.
Card 2 demo: menu row Rename with icon | *In a row | 14 at 10 from the label, in muted-foreground, so the words lead.
Card 3 demo: Check in after 15:00 (clock icon) see notes | *In a line of text | 16 in a 16 line box, centred on the x-height, never on the baseline.

## Labels
Box 1 demo: icon button (trash) with its Tooltip open: Delete booking | `<Button size="icon" aria-label="Delete booking">` | An icon button names its action in aria-label, and a Tooltip shows the same words on hover and focus. 81 of 89 icon buttons in src do it. (count from code)
Box 2 demo: tag with check icon *Paid | `aria-hidden on the svg` | Next to a word, the icon is decoration: the Icon base sets aria-hidden, so readers hear Paid once.

## Do and don't
Do box: *Export button with the set's icon, an icon button (more)
Do: Icons from the set: 16 grid, 1px stroke, round ends, currentColor.
Don't box: *Export with a heavier 2px icon, a filled glyph button
Don't: A pasted 24 grid icon at 2px and a filled glyph. Both look heavier than every other icon on the page.

## Rules
1 Import from @/components/icons. If an icon is missing, add it to the set; never paste an svg into a piece.
2 16 by default, 14 in rows and small buttons. Other sizes need a reason.
3 An icon on its own is a button with an aria-label and a Tooltip. An icon beside a word stays hidden from readers.
4 Icons take currentColor. Colour them by their text, never on their own.

=== elevation
Title: Elevation
Intro: Flat by default. Paper for things that float, a scrim for things that stop the page, and glass for the one surface that should not hide what is under it.
Facts: Levels | Flat, Paper, Overlay ; Shadow | --paper-shadow ; Ink | antonio 990

## In a real piece
Caption: A card with its menu open and a tooltip. Hover a level.
Left lead: Four surfaces, one shadow each at most. Nothing is pure black.
Left rows (*name, note right): Flat: Card: a 10% ring, no shadow ; Paper: Menu: popover, its border, paper shadow ; Glass: Tooltip: 55% fill, 6 blur, grain ; Thumb: Slider thumb: thumb shadow
Stage card: *Casa do Rio | Fri 12 to Mon 15 December | more button with its menu open: Edit booking, Duplicate, separator, Cancel booking (destructive) | Slider at 60 with label Cleaning fee share, 60% | tooltip € 54 of € 90 on the thumb

## Levels
Card 1: *Flat | Cards, stat cards, tables. Sits on the page, so it gets an edge and nothing else. | `bg-card ring-1 ring-foreground/10` | 27 uses of the ring
Card 2: *Paper | Menus, selects, popovers, the combobox list. Floats over the page while you pick. | `bg-popover border-popover-border shadow-paper` | 22 uses of shadow-paper
Card 3 (surface over a scrim): *Overlay | Dialog, Alert Dialog, Sheet, Drawer. The page goes behind a scrim and focus is trapped. | `bg-popover ring-1 over bg-scrim` | 6 uses of bg-scrim

## Values
Caption: Shadows are drawn in antonio 990, never black. In Night they deepen and the surface itself gets a step lighter.
Columns: Token | Day | Night | Uses (values read from globals.css)
--paper-shadow ; --thumb-shadow (Night: the same at 40%, 40% and 35%) ; --scrim (Night value in destructive-ink with ", unchanged") ; --blur-glass ; --grain (svg fractal noise, 120 tile, 14%; Night: the same)

## Glass
Box 1 demo: tooltip Copy booking link with Kbd ⌘C | Glass, the Tooltip: | `bg-tooltip/55 bg-(image:--grain) backdrop-blur-(--blur-glass)` | Border at 80%. The beak is mixed solid so it reads as one piece.
Box 2 demo: Image Compare with labels Before and After | Labels on an image, Image Compare: | `bg-background/80 backdrop-blur-(--blur-glass)` | The thumb takes the thumb shadow.

## Do and don't
Do box: card with an open menu: Edit, Duplicate
Do: One paper shadow on the one thing that floats. The card under it stays flat.
Don't box: card *Casa do Rio with a heavy black shadow and a filled box inside: 3 nights, € 420
Don't: A big black shadow on a card that does not move, with a filled box inside it. It floats over nothing.

## In the code
a Stock shadows sit where paper is meant: Sheet and Toast use shadow-lg, the chart tooltip shadow-xl, Navigation Menu shadow-md, Sidebar and the Tabs indicator shadow-sm, Tooltip shadow-2xs.
b --scrim is 10% in Night too. On #1f1f1e it barely dims the page, so a Night overlay reads by its surface alone.
c Dialog uses a ring and no shadow; Sheet uses a stock shadow. The two overlays look different for no reason.
d The thumb shadow is on Slider, Slide to Confirm and Image Compare thumbs. The Switch thumb, the other thumb, has none.
(Check each of a to d against the code now. Drop a note that is no longer true and say so in the report.)

## Rules
1 Flat is the default. A surface earns a shadow only if it floats over other content.
2 Use --paper-shadow for anything that floats. Never a stock shadow utility.
3 An overlay dims the page with --scrim and traps focus. It does not add a second shadow.
4 Glass is for small, short-lived surfaces, like a tooltip. Never a card or a panel.

=== day-and-night
Title: Day and Night
Intro: Night is never brighter than 300. Every piece reads its roles, the roles change, and nothing else has to know which theme it is in.
Facts: Switch | class on html ; Change | circle, 400 ; Ceiling | 300 #e2e2e1

## In a real piece
Caption: The same card in both, side by side. This works because .light and .dark can be set on any part of the page.
One box split in two halves, left pinned .light labelled Day, right pinned .dark labelled Night, the same card in each: *Casa do Rio | *Confirmed tag | Fri 12 to Mon 15 December, 2 guests | a photo with Avatar IC on its corner | Checkbox checked Late check in + Switch | input Note for the host | *Message | *Pay € 420

## How switching works
Left: a box with the theme toggle button top right and a dark quarter circle growing from it, mono tag: circle from the button, 400
Right, five numbered rows (*title, quiet line under):
1 The toggle asks next-themes for the other theme | theme-toggle.tsx, classes { light: "theme-light", dark: "dark" } on html
2 Tokens swap, nothing else | The .dark block in globals.css re-points every role. Pieces never test the theme.
3 The new theme grows as a circle from the button | document.startViewTransition, clip-path circle over --duration-theme 400 on --ease-even
4 Reduced motion or no View Transitions: at once | Transitions are held off for one frame, so nothing fades through the change
5 A part of the page can keep its own theme | dark: is (&:is(.dark *):not(.light *)), so .light inside Night brings Day back

## The 300 ceiling
Caption: Night uses the scale from 990 up to 300 and stops. The number under a step is how many Night roles point at it. Day steps 50 to 250 are never used in Night.
Strip: the 23 steps; 50 to 250 faded, a cobalt line at 300, step number and the count of Night roles under each used step (computed).
Table columns: Lightest Night values | OKLCH L | What it is
--foreground: foreground, primary, ring and chart-1 all stop at 300 #e2e2e1 ; --chart-2: The second chart series ; --range: The Slider's filled part ; --warning-ink: The lightest status ink, under the ceiling

## Images and marks in Night
Card 1 demo (Day half, Night half): Avatar IC | *Photos keep their colour | No filter, no dimming. Avatar draws its edge with after:border-border, mix-blend darken in Day and lighten in Night, so a dark photo still has an edge.
Card 2 demo: Brand Mark, Checkbox, Switch in both | *Marks and icons invert | Icons and the Brand Mark take currentColor. On marks are Primary, so a Night Checkbox is a 300 square with a 975 check. The off Switch thumb turns muted-foreground.
Card 3 demo: *Book button in the brand colour in both | *A brand keeps its hue | .brand-sample carries a brand to Primary and the ring: #0f766e in Day, #5fb8ac in Night, lifted so it reads on #1f1f1e.

## Do and don't
Both, on a Night box: *Payout sent | € 1,240 to the account ending 4821. | *View payout
Do: Night from the tokens: a 975 page, 300 text and a 300 Primary. Quiet, and its text clears 4.5:1.
Don't (pure black card, pure white text and button): Pure black and pure white. The contrast is 21:1, it glares, and the card no longer sits on the page.

## Rules
1 Never write a colour for Night. Use the role; the .dark block does the rest.
2 Nothing in Night is lighter than 300. If text looks dim, the surface is too light, not the text too dark.
3 Check both themes. The pairs on the Colour page clear 4.5:1 for text and 3:1 for edges in Day and in Night; a new pair has to as well.
4 A sample, a code block or a preview may pin its theme with .light or .dark. A page may not.

# Audit: Batch 24, the 12 blocks

Report only: no code, piece or block changed. Branch `batch-24`, worktree /Volumes/Rui-Storage/Projects/Antonio-w24, measured against the Batch 21 production server at http://localhost:3320/ on 30 Nov 2026.

## How this was measured
- Every block preview, every state, at 1440 and 390, Day and Night: 80 shots in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch24/blocks/ (named `<block>-<state>-<day|night>-<width>.png`). No console errors on any of the 80 loads.
- Numbers come from the live page (Playwright, reduced motion): the left edge of every line of text, every flex and grid gap, every surface (border, ring or fill) and the space from its edge to the nearest text, every font size, line height and weight. All in CSS pixels at 1440 unless the line says 390.
- "Edge" means where text starts. "Inset" means the space from a surface's edge to the text inside it.
- Scripts and raw numbers: screenshots/batch24/ in the worktree (audit.mjs, probe.mjs, probe2.mjs, measure.json; gitignored).

Two things are fine everywhere and are not repeated below: weights are only 400 and 500, and text uses one muted grey (rgb 105,105,104 in Day).

---

## Sign in
http://localhost:3320/blocks/sign-in (preview: http://localhost:3320/blocks/sign-in/preview?state=sign-in)

1. **Heights fight.** The two fields are 64 tall (label inside), both buttons 28. The one thing to press is the thinnest thing on the screen. *Fix:* full-width buttons on Sign in at the lg size (32), or a new 40 size for auth and pricing.
2. **Six gaps in a 384 wide column.** 4 (title to line), 12 (Sign in to Forgot password), 16 (mark to title), 20 (field to field), 24 (between form groups), 32 (head to form). *Fix:* three steps: 4 for a title and its line, 16 inside a group, 32 between groups.
3. **Five actions after the fields.** Sign in, Forgot password, "or", Email me a sign in link, Create an account, stacked over 190px. Forgot password floats 12 under the button, closer to the button than to the field it is about. *Fix:* put Forgot password on the Password field's row (end side) and keep one link below.
4. **Provider buttons missing** (known): Google, Apple, company sign on. They belong in the "or" group as a stack of outline buttons, one logo each, before the email link. Note: naming Google or Apple clashes with the rule "never name outside brands in copy", so this needs Rui's word on an exception for sign in providers.

## Settings
http://localhost:3320/blocks/settings

1. **The two columns do not start on one line.** The section nav's first word sits at y 158, the section title "Profile" at 152: 6px apart, side by side. *Fix:* start the section title on the nav row's text line (or the nav on the title's).
2. **The same word twice at the same step.** The active nav row says "Profile" at 13/500; 188px to the right the section title says "Profile" at 13/500 again. The section title adds nothing and outranks nothing. *Fix:* drop the section title and keep its line as the lead, or raise it a step.
3. **Five left edges in the content area:** 32 (page title and the nav's fill), 42 (nav icons), 68 (nav words), 256 (section title), 267 (field labels inside the fields). The nav's words sit 36 in from the page title above them. *Fix:* let the nav fill hang into the gutter so the icon lands on the page title's edge (32).
4. **Five gap steps:** 24 (page header to content), 32 (nav to section), 24 (section title to fields), 20 (field to field), 8 (field to hint). *Fix:* the same three steps as Sign in.
5. **Phone: the nav eats the screen.** At 390 the five nav rows take 150px above the first field. *Fix:* on a phone the sections become a Select or a sideways Segmented Control.

## Table with filters
http://localhost:3320/blocks/table-with-filters

1. **The table scrolls sideways at 1440.** The table is 1124 wide inside a 1120 frame: 4px of sideways scroll on a desktop. *Fix:* in Data Table, the table never wider than its frame (a piece bug).
2. **Header labels sit 3px right of their columns.** Student 307 over 304, Instructor 717 over 714, Date 1052 over 1049; Price ends 3px short of the prices. The sort button's own padding pushes the label in. *Fix:* in Data Table, pull the sort button out by its padding so the label sits on the column's text edge.
3. **Columns sits alone on its own row.** 28 tall plus 12 of gap: 40px between filters and table for one button. *Fix:* Columns at the end of the search and filter row.
4. **Three heights in one toolbar:** search 28, filter chips 24, Add filter 24, Clear all 24, Columns 28. *Fix:* one height (28) across the row.
5. **Noise and phone.** "0 of 12 rows selected" shows, but the table has no checkboxes (0 found), so nothing can be selected. At 390 the table is 668 wide in a 342 frame and cuts "Instructor" in half. *Fix:* hide the selection count when rows cannot be selected; on a phone, rows become a list (Item) with the two key facts.

## Dashboard header
http://localhost:3320/blocks/dashboard-header

1. **Four left edges in one card** (the Card problem). Stat Card and the chart Card: grey title pill at +16, text at +26, the chart's grid lines at +31, the first bar at +46. The chart's right inset is 21, its left 31, so the chart is not centred in its card either. *Fix:* the new one-edge Card: title, number, caption and the chart's plot all start at one inset.
2. **Box in box, ten times.** Four Stat Cards and the chart Card, each a ringed box with a grey pill box inside: ten surfaces before any data. *Fix:* label as plain text in the card (the plain look), so each card is one surface.
3. **The bars outweigh the numbers.** Seven bars, each 122 wide, in a dark fill (Day) across 1120 by 192. The eye lands on the chart before the four numbers that matter. *Fix:* a max bar width in the Chart piece (about 32) and the quieter chart fill.
4. **Rhythm:** 24 (header to cards), 16 (card to card), 24 (cards to chart), and inside a card 16 (pill to number) and 4 (number to change). Close to fine; the 16 next to 24 between the same cards reads as a mistake. *Fix:* 16 between all cards, cards and chart alike.
5. **Phone: 560px of stat cards.** At 390 the four cards stack, 128 each plus gaps, before the chart starts. *Fix:* two by two on a phone, with a compact Stat Card size.

## Empty states
http://localhost:3320/blocks/empty-states (states: first-run, no-results, error)

1. **A huge dashed box.** First run: the dashed box is 1120 by 716; the message inside is about 290 by 200, so 93% of the box is empty. A dashed outline that size reads as a drop zone. *Fix:* no outline, or a box that hugs its content, placed near the top.
2. **The message is far from where the eye starts.** Its title sits at y 487 of 900, centred in the stretched box. *Fix:* fixed space above (64) instead of centring in whatever height is left.
3. **The same action twice, both filled.** First run shows "New lesson slot" (Primary, page header) and "Open a lesson slot" (Primary, in the empty state). *Fix:* while the list is empty, the empty state's button is the only Primary; the header's goes quiet or hides.
4. **A one-off line height.** The description is 13px on a 21.1 line; body text everywhere else is 13 on 16. *Fix:* in Empty, the description on the body line height.
5. **No results: toolbar heights** as in Table with filters (search 28, chips 24). Same fix.

## Site nav
http://localhost:3320/blocks/site-nav

1. **The links look centred but are not.** They centre in the space between the brand (74 wide) and the button (108 wide), so their middle is 702.6 while the page's is 720: 17px left. *Fix:* three columns, the outer two equal, so the links sit on the true centre.
2. **Two heights in one bar.** Link fills are 32 tall, the button 28, the Brand Mark 32. *Fix:* the button at lg (32), or link fills at 28.
3. **Fine:** edges (brand on the container edge, 168), one action, phone menu with 44 tall rows. No third finding worth a change.

## Footer
http://localhost:3320/blocks/footer

1. **The tagline floats between link lines.** Links run on a 24 pitch (88.5, 112.5, 136.5); the tagline's lines start at 108 and 124, matching nothing. *Fix:* put the tagline on the link grid (its first line on 88.5).
2. **Phone: two plus one columns.** At 390 Lessons and Schools sit side by side and Maré drops alone below, leaving a 175 wide hole on the right. *Fix:* one column on a phone, or three narrow columns.
3. **Padding differs from the other site blocks:** 64 top and bottom at every width, where the section blocks use 96 from 768. Fine for a footer on its own; on a page the step from 96 to 64 shows. *Fix:* one section padding token for every site block (see Patterns).

## Section header
http://localhost:3320/blocks/section-header (states: start, center)

1. **The title is the app's page title.** 20/500, the same step as "Bookings" inside the App Shell. On a site at 1440 with 96 above and below, a 48 tall header in a 240 tall section reads small and sparse against the north stars. *Fix:* site section titles at the display step (32).
2. **The other site blocks do not use it.** FAQ, Feature grid, Steps and Pricing each build their own Page Header, with different settings (FAQ has no width cap, the others cap the text at 576). The block exists but nothing reuses it. *Fix:* make it a Page Header preset (a size "site-section") that all five use.
3. **Fine:** the action lines up with the title's line (both top 96), and the centre state at 390 stacks cleanly.

## FAQ
http://localhost:3320/blocks/faq (states: one-column, two-columns)

1. **Answers sit 1px left of their questions.** Question text at 385, answer at 384 (one column); 558 and 557 (two columns). Small, but it is the one edge this block has. *Fix:* in Accordion, trigger text and content on one edge.
2. **Centred head over a left list.** One column: the title is centred on 720 while every question starts at 385. The block's own use line says "Centre it only where what follows is centred too". *Fix:* start-align the head in one column.
3. **Dense for a site.** Rows are 38 to 39 tall with 13px questions: app density on a marketing page. *Fix:* an Accordion size for sites (taller rows, about 52, more air above the answer).
4. **Two columns leaves a widow.** The head's line wraps at 320 into "Weather, gear, levels, and what happens when plans / change." *Fix:* a wider head column (two fifths) or a shorter line.

## Feature grid
http://localhost:3320/blocks/feature-grid (states: icons, pictures)

1. **Two edges per card.** Icons: the icon at +16, title and line at +58. Pictures: the picture at +6, the text at +16. The section title starts on the cards' outer edge, so the text inside is 58 (or 16) in from it. *Fix:* icon above the title, everything at one inset; pictures full bleed or at the text's inset.
2. **Uneven bottom space.** Row one stretches to 104: "Weather holds" (three lines) has 16 under its text, its neighbours 32. *Fix:* no stretch with a border; or drop the borders so uneven ends do not show.
3. **Twelve surfaces for six claims.** Six ringed cards, each with a tinted icon square (icons) or a filled picture frame inside (pictures, box in box). *Fix:* the editorial version: no card borders, icon, title and line on a grid with more air between items.
4. **Grey on grey.** Titles 13/500, lines 13/400 muted: everything is the body size, so the grid has no voice at 1440. *Fix:* comes with the site type step (Patterns 4).

## Steps
http://localhost:3320/blocks/steps

1. **The line sits under the number, not the title.** Number at +0, title at +16, description back at +0, tick at +12. At 390 the same: number 60, title 76, description 60. *Fix:* hang the number in the gutter so title and description share one edge.
2. **Phone: a dash and a broken line.** At 390 each tick lies down beside "1" and reads as a dash, and the joining line runs under it without touching it. *Fix:* the number itself as the mark (no tick), or the line starting at the tick.
3. **A one-off 2px gap** between title and description (everywhere else a title and its line are 4 apart). *Fix:* 4.
4. **Thin for its space.** Four steps fill an 82 tall strip inside a section padded 96 above and below. *Fix:* the step number as a large figure (24 or 32) above each title, the editorial pattern; it also solves 1 and 2.

## Pricing
http://localhost:3320/blocks/pricing (states: monthly, yearly)

1. **The price shouts over the title.** Prices are 32, the section title 20: "€180" is the loudest thing in the section. *Fix:* the site type step (Patterns 4).
2. **Six gaps inside one card:** 8 (name to line), 16 (header to price), 4 (price to "a month"), 24 (price to list), 8 (list rows), 16 (list to button), 16 (bottom). *Fix:* three steps.
3. **Thin full-width buttons.** "Choose ..." buttons are 325 wide and 28 tall, the same as Sign in. *Fix:* lg (32) for full-width buttons.
4. **The popular plan is marked only by a badge and a filled button.** The three rings are identical. Fine for calm, but the Badge (20 tall) sits in a 16 tall title row on a negative margin to fit. *Fix:* leave the look; if the badge stays, give the title row 20.
5. **Phone: 900px of plans.** At 390 three cards stack, about 280 each, Popular second. *Fix:* the Segmented Control picks a plan on a phone, or Popular first.

---

## Patterns: one rule fixes many

1. **One text edge per surface.** Decoration (title pill, icon, picture, chart, sort button) either sits on the text's edge or bleeds to the surface's edge. Breaks it today: Dashboard (4 edges a card), Feature grid (2), Settings nav, Table header (3px), FAQ (1px), Steps. Fix in pieces: the new Card, Data Table's header, Accordion, Stepper, Nav item's fill.
2. **Three gap steps.** 4 between a title and its line; 16 inside a group; 32 between groups (40 between parts of a site section). Breaks it today: Sign in 6 steps, Pricing card 6, Settings 5, Table 4, Steps' 2. Fix: the blocks only, layout classes.
3. **One control height per row; 32 for the big moment.** Today: 24 and 28 in the table toolbar, 28 and 32 in Site nav, 28 buttons under 64 fields in Sign in, 28 full-width buttons in Pricing. Rule: a row shares one height; full-width and hero actions use lg (32).
4. **A site type step.** Site section titles at the display step (32), prices back to 24 under them. Today the site title (20) equals the app page title, and Pricing's prices (32, Rui's Batch 21 call) outrank it. This reverses that call, so it is Rui's to make.
5. **One line height for 13px text.** Today 16 (most), 19.5 (Field description), 21.1 (Empty description). Fix in Field and Empty.
6. **One section rhythm for site blocks.** Today: sections 96 top and bottom (64 on a phone), Footer 64 at every width, header to content 40 on sites, 24 in the App Shell, 32 in Sign in. Rule: one section padding and one head-to-content gap per context (site, app), set once, ideally as the Section header preset (Section header finding 2).
7. **One surface per idea.** No box inside a box: title pills inside ringed cards (Dashboard), picture frames inside ringed cards (Feature grid), a dashed box stretched to fill the page (Empty states). The plain Card look and Rui's one-edge Card cover most of it.
8. **The same action never twice, never two Primaries in view.** Empty states' first run. The rest of the blocks keep to one Primary.
9. **Phone layouts are stacked desktops.** Settings nav, Dashboard cards, Table, Footer columns and Pricing all just stack, which costs 150 to 900px before the content that matters. Each needs its own phone arrangement (listed per block).

## Consistency across blocks (the same thing done two ways)
- Card: the pill look in Dashboard, the plain look in Feature grid and Pricing.
- Section heads: four site blocks build their own Page Header, each set a little differently; the Section header block is not reused.
- Full-width buttons: 28 everywhere, under 64 fields (Sign in) and in 325 wide cards (Pricing).
- Head to content: 40 on sites, 24 in the App Shell, 32 in Sign in.
- Toolbars: Table with filters and Empty states share the 24 and 28 mix.

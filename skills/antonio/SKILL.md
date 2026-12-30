---
name: antonio
description: Build UI the António way in an app that uses António, a component library for calm product UI. Use before building or restyling any screen, site page, landing page, component, form, table, list, menu, panel, empty state or colour, and whenever someone asks for António's look or for a screen or site with taste. Signs an app uses it, a components.json with an "@antonio" registry, or antonio.css beside the app's main CSS file.
---

# António

António is a component library for calm product UI: pieces, a theme of tokens and motion, and ready screens called blocks, in Day and Night. Site: https://www.antonio-ui.com. The full reference for agents: https://www.antonio-ui.com/llms.txt (every page in one file: https://www.antonio-ui.com/llms-full.txt).

<!-- catalogue:start (written by scripts/catalogue.mjs) -->
## What António has

Core pieces, the ones every screen is built from: alert, alert-dialog, avatar, badge, breadcrumb, button, button-group, calendar, card, checkbox, combobox, command, date-picker, dialog, empty, field, form, input, input-group, label, link, menu, popover, progress, radio-group, segmented-control, select, separator, sheet, skeleton, slider, spinner, switch, table, tabs, text, textarea, toast, toggle, toggle-group, tooltip.

- Frame: app-shell, collapsible, nav-item, page-header, resizable, split-layout, stepper, toolbar, starter-list, starter-detail, starter-settings, starter-overview.
- Forms: action-bar, copy-button, file-upload, filter-bar, theme-toggle, inline-edit, inspector, password-input, period-picker, search-input, sign-in, unsaved-changes.
- Data: accordion, activity-calendar, chart, data-table, description-list, diff, item, kbd, rolling-counter, stat-card, status-dot, timeline, truncate, reconciliation.
- Content: code-block, corner-fold, document-viewer, screen-stage, lightbox, page-strip, reader, long-read.
- Overlays: context-menu, hover-card, tour.
- Feedback: error-state, empty-states.
- Conversation: bubble, message, pulse, trace, agent-approval.
- Site: animated-icon, brand-mark, halftone-field, orb.

Not sure which piece? Say what the screen has to do: https://www.antonio-ui.com/resolve?intent=pick%20a%20date%20range or `npx antonio-ui resolve "pick a date range"` gives the piece, why, and the runner-up.

Experimental pieces exist too: they install and work, but no real screen uses them yet. Prefer a stable piece when one fits. The full list, with jobs, packs and status: https://www.antonio-ui.com/catalogue (and as data: https://www.antonio-ui.com/catalogue.json).
<!-- catalogue:end -->

## Before you build a screen

Pieces are the small part. What makes a screen good is how they come together, and that shows only when you look at it. Work through these eight steps in order, every time. For a page of a small site, follow the site steps under Taste instead:

1. Name the screen's job in one line, such as "chase what is unpaid today" (rule 1). Pick its mood below, and write one sentence that says what leads, without the name of a piece (rule 39).
2. Find the idea, then its picture. Ask how the real thing is kept, used or counted, and let that be the layout (rule 41). Look through what the product owns, then find a photograph or a rich painting of its real subject, close up, with one light and a dark side (rules 41 and 49). Download it into `public`, note where it came from and its licence, and open it to see where its quiet areas are before you place a word. Never draw the subject from flat shapes instead. One subject: one photograph is the page. Several things with a photograph each: keep every photograph whole and stand them on a plain page, the ones that matter now large (rule 52). Never lay one on another.
3. Choose the frame by the number of places, not by habit. One to five places: the picture is the page (or, with a photograph for each thing, a plain page of them), with Glass Nav and one Clear Panel or the subject's own strips over it, in the app's own layout. More places, or tables worked through all day: App Shell, from the closest pattern (https://www.antonio-ui.com/patterns.md lists them) and its starter (`starter-list`, `starter-detail`, `starter-settings`, `starter-overview`). App Shell fills its parent, so the parent needs a height (`<div className="h-svh">`): without one its scrolling breaks. An app's own look goes in the app's own files; the pieces keep their behaviour.
4. In App Shell, keep one skeleton on every page: the top row, the page's name only in the breadcrumb, only buttons in the top row, one gutter, sections 40px apart (rule 13), thin rules between sections and never a box inside a box (rule 4). A picture that is the page has no top row and no breadcrumb. On a phone and a tablet it has Glass Top: Back or the app's mark at the start, one action or two at the end, and between them the page's name once its title has scrolled away.
5. Stick to the limits in the rules: 1 primary action and 2 others, 2 bands before the content, 4 metrics, 1 colour column, 7 columns, and 1 group open past 50 rows.
6. Build it twice: test with worst-case data, phone width, and Day and Night (rule 12). Then check every rule, the taste rules below included, before you call it done.
7. Cut once more: take out every line, box and number nobody would miss (rules 5 and 29).
8. Look at it (rule 40). With the app running: `npx antonio-ui look localhost:3000/<page>`. Open the picture it names, answer its eleven questions in words, fix what you see, and draw it again until every answer is yes. Building without an error is not the end of the work; this is. Without Chrome, take the same pictures with the browser tool you have. Never leave it to the person to find what a picture would have shown you.

The composition rules, each with a check that passes or fails, live in one place: https://www.antonio-ui.com/patterns/rules.md. Read them before step 3, and check every one in step 6. Where that page and this file differ, this file is right: it came with the pieces you have. Each pattern (https://www.antonio-ui.com/patterns.md) has a prompt with its data, states and checks pasted in.

<!-- taste:start (written by scripts/catalogue.mjs from src/app/patterns/taste.ts) -->
## Moods

A mood is how a whole screen comes together. Pick one before you build.

1. Say who opens this screen and what they came for, in one line, and pick the mood that fits. A screen that needs two moods is two screens.
2. Say what leads. Write it as one sentence without the name of a piece: "the sea today, with everyone who goes in on its tide". If the sentence is "a sidebar with some cards", stop and find the idea first.
3. Look through what the product already owns (its pictures, its data, its papers, its people) before drawing anything new.
4. Lay it out twice, once for a phone and once for 1440 pixels, then let 1920 use its extra room.
5. Build it from the pieces, draw it, look at it, and fix what you see (rule 40).

### Today

They open the app to see what is going on and what comes next.

- Leads: The one fact the day turns on, shown on a real picture of this product's own place: the building with its rooms lit, the beach with the tide, the street with its stops.
- With room: The picture fills the window. One glass panel floats at its side with what is due first, its button, and the day in order, each group in its own block (rule 51); the navigation floats on glass at the top. Where the work is too wide for a panel, the picture keeps the top and the days stand side by side under it.
- On a phone: The scene runs to the edges of the screen and the page is a sheet over its foot. One list in blocks, what is next first.
- Quiet: Everything after today. A status shows only where someone has to act.
- Leave out: A row of four figures, a greeting, a chart nobody asked a question of, a picture in a rounded box, a drawing of flat shapes.
- Start from: `starter-overview`, or a picture with Glass Nav.

### Scene

There is one thing to do here, and it is worth getting ready for: an exam, a call, a delivery.

- Leads: A photograph of the moment itself, close up and well lit, with the real object on it, set in type and lines and never a second photograph: the exam paper, the ticket, the route.
- With room: The picture runs to the edges of the window and holds the title and the one filled button. When there are up to six things to pick, each is a strip of the window with its own photograph: the open one is wide, the rest are narrow and named, and pressing one opens it. With more, they stand in columns under the picture, all named in the first window: someone may have come for the third one.
- On a phone: The strips lie across, the open one tall. The object keeps its size, the words come under it on the picture's own dark, and the button is in view.
- Quiet: The other choices: names and one fact each, on hairlines.
- Leave out: Three equal cards for three choices, a progress bar at zero, instructions above the button.
- Start from: Media Slot and Button in App Shell.

### Shelf

They choose one from many: chapters, books, rooms, products.

- Leads: The next one, four times the size of the others, with its button beside its name.
- With room: The lead takes two columns and two rows of the first group. Every group after it is one row that runs off the window's edge.
- On a phone: The lead runs edge to edge, then two in a row. Later groups scroll sideways.
- Quiet: Name and one muted line under each picture. The filters sit at the title's end.
- Leave out: A photograph behind the pictures, a frame round each one, a badge printed on it, "Not started" on everything not started.
- Start from: Media Slot, with Card Strip for the rows.

### Desk

They work through a list all day: students, invoices, bookings.

- Leads: What the list has to say, as one sentence at the display size: how many there are, then in muted how many need them.
- With room: The table at full width with rows of two lines and a face or a picture where there is one. Who needs something is the first group, with its reason in the group's head.
- On a phone: The number on the picture, the list with its faces as a sheet under it. The page's action is the round button in the bar.
- Quiet: Every column but the first and the figure the job is about.
- Leave out: A status on every row, a column that says the same all the way down, a page of eight rows over half an empty window.
- Start from: `starter-list`.

### Record

They open one of something: a student, a booking, a payout.

- Leads: What is being decided or what happens next with it, as a figure or a sentence, beside the person or the thing itself.
- With room: One sentence, then who it is with the facts, what is left to do, and the history, side by side. The work is in the first window. A scene stays on the page that lists the records: used again on each one it says nothing new and pushes the work down.
- On a phone: The figure on the picture, the lines, then the facts. The main button stays at the foot.
- Quiet: Facts nobody changes. History folds to its last three.
- Leave out: Tabs that hide the reason for coming, a grid of label and value boxes.
- Start from: `starter-detail`.

### Task

They came to finish one thing: a form, a setting, a payment.

- Leads: The question, in plain words at the display size. Settings ask no question: people come for one row and find it by its section, so the section names lead and there is no line above them.
- With room: Settings: the sections side by side, all in the first window. A form: one column of 440 to 600 pixels, set where the eye starts, with what the answer makes standing beside it and changing as they type.
- On a phone: One question fills the screen at a time when there are more than five. The button is pinned at the foot.
- Quiet: Help sits under its field and says what happens, not what to type.
- Leave out: A line at the top that is true every day, every setting in a card of its own, two buttons of the same weight, a form in a box in the middle of nothing.
- Start from: `starter-settings`, or Focused Column.

### Paper

The document is the thing: an invoice, a receipt, an exam, a contract.

- Leads: The paper itself, white, with a soft shadow, on a quiet ground, and its one large figure or title.
- With room: The paper at its true proportions, near the window's height. The controls stand beside it, never on it.
- On a phone: The same words laid out for the phone, with the figure first.
- Quiet: Lines and labels on the paper are hairlines and muted words.
- Leave out: A paper inside a card, a toolbar across its top, colour on the paper that is not the business's own.
- Start from: Invoice Paper or Document Viewer.

### Sitting

They stay for twenty minutes: an article, a lesson, a book.

- Leads: The first line of the text, or its title over its own picture. Then nothing but the text.
- With room: One column at the reading size with air on both sides. Pictures break out of it.
- On a phone: The text at 17 pixels with 24 at the sides. The frame leaves while they read and comes back when they stop.
- Quiet: Progress, chapter and settings, until they are touched.
- Leave out: A side list that stays open, cards for related reading in the middle of the text.
- Start from: Reading Column with Long Read or Reader.

### Talk

They write or speak with someone, or with an assistant.

- Leads: The last thing said, and the field to answer in.
- With room: The talk in one column of 600 to 680 pixels. What it is about, the booking or the page, stands open beside it.
- On a phone: The talk and the field, nothing else. What it is about is one line at the top that opens.
- Quiet: Times, names said once for a run of messages, tools that ran.
- Leave out: A picture beside every message, a box round every answer, chips of suggestions that never leave.
- Start from: Message and Chat Input in App Shell.

### Welcome

They see the product for the first time: a site's first page, a sign in, an empty app.

- Leads: One object only this product could have, large, then a two-tone sentence at the display size and one button.
- With room: The object and the sentence fill the first window together, and the top of what follows shows at its foot.
- On a phone: The same order. Sentence and button are in view without scrolling.
- Quiet: Everything that explains.
- Leave out: Three features in a row, a badge above the headline, a picture of the app that is a grey box.
- Start from: `editorial-page`, `sign-in` or Empty States.

## Taste

The composition rules keep a screen from carrying too much. These 39 keep it from looking assembled: how the pieces become one screen, how type, surfaces and space are set on every screen, how a small site is composed, and what a screen says and does when it is used. The pieces already hold the right sizes, colours and surfaces, so most of these rules are about not overriding them. Read them before you build, and check every one before you call a screen or a page done.

### Assembly

For every screen. Good pieces side by side are not yet a good screen: these rules are about the whole, and it is judged by looking at it, not by reading its code. When one of them and a limit pull apart, the whole wins.

#### 39. Something leads

Every screen has one thing seen first, and it is what the person came for. Give it about twice the room or the size of anything else: a scene at the hero size, a title at the display size, the next item four times as large as the rest. When nothing leads the screen is correct and empty at the same time. When the loudest thing is a button or a status, the wrong thing leads. What leads makes room for the work: if it pushes what people came to do or to choose from out of the first window, it is too large. A line that leads carries a fact that changes, such as "3 things left to do". One that would be true every day is a tagline, and it goes. When the line has two halves, the one that changes or needs someone is in ink and the one they already know is muted: Ana comes at 11:00, then in ink, 1 bike short.

Check: Blur the screen: one shape stands out at every size, and it is not a button, a badge or the menu. At 1440 by 900 every choice or task the page is for is at least named in the first window, and the leading line would read differently next week.

#### 40. Look before you show it

A screen is finished when it has been looked at, not when it builds. Draw it at 320, 390, 820, 1440 and 1920 pixels, in Day and Night (`npx antonio-ui look <address>`), open the picture, answer its eleven questions in words, fix what you see and draw it again. A person never has to send a picture of what is wrong: whatever they would point at was there to be seen first.

Check: The last picture was drawn after the last change, and all eleven answers are yes.

#### 41. One thing only this product has

Cover the name and the screen still says whose it is. That comes from the subject: the paper of an exam, the tide at a surf school, the pages of a book, drawn or photographed, holding real data. It does not come from a colour, a gradient or an icon in a circle, and good pictures in a grid are not enough either: swap the bikes for plants, and if the layout still fits, the idea is missing. Find it in how the real thing is kept, used or counted, and let that be the layout: bikes stand along a wall, so a bike that is out is a gap in the rack, with its return time in the empty place. Look first through what the product already owns: the best picture is often in there as a thumbnail. One picture leads one page: the same scene on the next page says nothing new.

Check: With the logo covered, someone names the subject from the first window. Swap the subject for another trade: the layout no longer makes sense.

#### 42. The picture is the page

A picture that leads runs to the edges of the window and the screen happens on it: the title, the next step and the navigation lie on the picture itself, clear of its subject. It is never a banner in a rounded box with the page starting under it, and no other photograph lies on it (rule 52). A smaller picture in a set stands free, with no frame and no box to hold it with its words: its name and one muted line are under it, and one short fact, such as a level, may lie on it as a frosted pill. Where words lie on a picture, a shade of the picture's own dark comes up behind them, never grey or black, and the words are in the light ink for pictures (`text-on-scrim`) by Day and Night. On a phone the picture runs under the clock to the top edge, with clear glass buttons on it and no bar (Glass Top).

Check: What leads touches the edges of the window. 0 frames round a picture, 1 pill on one at most, 0 words over the thing it shows, and every word on it still reads at the lightest spot behind it.

#### 43. Loud, normal, quiet

A screen speaks at three volumes: one loud thing, a few at normal, the rest quiet. Equal boxes in a grid are one volume, however good each box is. Make the first one larger, let a later group be one row that runs off the edge, turn the last into plain lines.

Check: 6 or more boxes of one size never fill the first window with nothing larger beside them.

#### 44. Every size is designed

A phone, a tablet, a laptop and a large screen are four layouts of one idea. A narrow column in the middle of a wide window is a phone page left on a desk, unless it is a text to read or one task. What leads on a phone leads on a desktop too. From 1680 pixels the extra room goes to what leads. A button is drawn 32 to 36 pixels tall on all of them: under a finger it is the unseen area around it that is 44, never the button. Only the pieces of a floating bar are drawn 44.

Check: At 1440 and 1920 pixels no empty area is larger than what leads; at 320 pixels the next step is in view above any bar. Outside a floating bar, 0 buttons with words are drawn taller than 36 pixels.

#### 45. Say the shared fact once

When rows or cards share a fact, the fact becomes the head of their group and leaves the rows: "Waiting for a day, 2", not a badge on each. The usual case says nothing. A status appears when it is news, a bar when there is progress, a count when it is not zero.

Check: 0 words repeated down a column or across cards; 0 empty bars; 0 statuses for the usual case.

#### 46. The next step is in sight

One filled button says what to do now, by name: "Continue exam 1", not "Open". It sits with what it acts on, in the first window at every size, and it changes as the person gets further. When several things are equally next, such as four boats due at once, the first in time gets the filled button and each other one opens from its own place.

Check: Someone who has never seen the screen says what to do next without scrolling, at every size.

#### 47. Pages are family

Open two pages of a product one after another: the first line, the left edge, the title's size and the width of the page stay where they were, and only the idea changes. Parts on one page share their edges, their gaps and their corners.

Check: Two pages laid over each other share the left edge, the title's place and the page's width.

#### 49. Made now, not only tidy

Crisp is lines and spacing. Modern is light, material and depth, and a tidy screen without them looks years old. Use a real photograph or a rich painting, close up, with one direction of light and a dark side. Never a drawing of flat shapes, clip art, a cartoon, a patterned sky or an icon made large: when no good picture exists, find or make one before building, and note its licence. For one place or one object, look for a photograph from above or straight on with quiet areas in it: one good one can show every state, by lighting, dimming or marking parts of it. For several things, each with its own photograph, the page itself is plain (rule 52). Let the few controls float over it on glass with a fine lit edge (Glass Nav for the places, Glass Top on a phone, Clear Panel for a list or a form), and keep the rest of the furniture out. Glass is for a picture: on a plain page an icon button has no box and stands on the page's own edge, and a date or a name, which nobody presses, never looks like a button. A side list, a top row and a grid of boxes round the subject make any subject look like admin.

Check: 0 flat drawings. One light and a real dark are in the first window. Count what is only furniture (bars, side lists, boxes, dividers): 2 at most in an app of one to five places.

#### 50. The subject does the work

The best control is the thing itself. A room is a window of the building, a pot is its own photograph on a plain page, a stop is its place on the street: pressing it opens it where it stands, and its state is something you see happen to it, such as a light that comes on when someone moves in. A list beside it says the same in words, for reading in order, and pointing at one lights up the other. Motion shows what changed, takes under a second and never plays for its own sake: the part that changed moves, the rest holds still, and with reduced motion it simply is in its new state.

Check: Press the subject and it answers. Change something and the picture changes with it. 0 pictures that would look the same with no data.

#### 51. Rows are held together

A list is never loose lines of text with space between them. Its rows share their columns: what the row is known by, its name over its facts, and on the right its time or money, each on one line down the list. A hairline parts the rows. When the list has groups, each group is a block with its heading on its own rows (Item Group `block` with Item Group Head), closer inside than between, and the last row ends inside the panel. A block of rows is a group, not a box in a box (rule 4).

Check: Follow each column down: one edge. Between two rows there is a line, and round each group a block or a rule. The last row is whole.

#### 52. Never a photograph on a photograph

A screen has one of two things. Either one photograph is the page, and only words, lines and glass lie on it. Or there are several photographs, and each stands whole, in its own light, on a plain page. Never both: a picture laid on a picture looks pasted on, cut out or framed, however good the two are. Do not cut a thing out of its photograph to put it somewhere else, since its own light and ground are what make it look real. With many things to show, those that matter now are large and the rest are small under them (Shelf). A photograph stays in full colour and full strength: never fade or grey one to say that something is away, finished or closed. That thing leaves the pictures and becomes a row in the list, with its reason and its button, so each thing is on the page once. A row's small picture lies on the page or on a panel, never straight on a scene. Photographs from many places read as stock: when the things belong side by side, photograph or render them as one scene, in one light and on one ground.

Check: 0 photographs with another photograph behind them, 0 things cut out of their own picture, 0 photographs faded or turned grey, and nothing shown both as a picture and as a row.

### Type and surface

For every screen, in an app or on a site. The pieces hold the sizes, colours and surfaces; these rules keep a screen from overriding them.

#### 14. Pass content, not styling

A piece carries its own sizes, colours, spacing, surfaces and motion. The screen hands it words, data and props, and spends its effort on what is unique to it: the words, the order, what is left out. Classes on a piece only place it: its width, its place in a grid, its distance from a neighbour.

Check: 0 type, colour, border, shadow, radius or padding classes on an António piece; layout classes only.

#### 15. Every size is a step on the ladder

One type ladder with four registers, set by the page's container. In an app: body 13px on 16px, section head 15px on 20px, page title 20px on 28px, figure 28px on 32px, what leads 32px on 36px (56px on 60px in a scene). Inside Site Column: body 15px on 24px, lead 20px on 28px, section head 24px on 32px, figure 32px on 40px, display 36px on 40px (30px on 36px on a phone). Inside Reading Column: body 17px on 28px, lead 20px on 32px, section head 24px on 32px, title 44px on 52px (32px on 40px on a phone). Inside Focused Column: an app's sizes, with help text on a 20px line. Reach a step through its piece (Text and its `reading` and `figure` variants, Page Header's sizes, Card's section title, Stat Card), never through a size class. Display type and figures are set at 400, labels and heads at 500. Nothing is bold. On a picture, display type is set at 500 and tight, since thin strokes are lost on it.

Check: 0 font sizes off the ladder, 0 weights other than 400 and 500, 0 display lines or figures at 500 unless they lie on a picture.

#### 16. Ink first, muted on purpose

Text is in the text colour by default. Muted is asked for (`variant="muted"`, or `tone="muted"` inline) and kept for metadata: dates, counts, captions, help text, and the quiet half of a two-tone heading. A screen that reads grey has lost its order. Hierarchy comes from size, weight and position, not from greying lines out.

Check: Every muted line is metadata or the quiet half of a heading; 0 paragraphs, labels or figures in muted.

#### 17. One signal per box

A surface shows it is a surface one way: a fill, an edge or a shadow, never two. By Day a card is white with one hairline; by Night it is one step lighter than the page, with no edge. Hover and selected are fills on what is already there. A chosen tile is a state, not a new box around it. A coloured stripe down one side of a box is a second signal: say it with words, or an Alert. Glass over a picture is the one exception: its fill, its lit edge and its shadow are one material, and they come with the piece.

Check: 0 boxes with two of fill, edge and shadow; 0 borders or shadows added by hand to a piece.

#### 18. One display per page

The largest type on a page appears once. On a site, display belongs to the hero, or to the first section of a page with no hero (`EditorialLead`); every other section heads at the section size. In an app one thing may be display: what leads the page (rule 39), a sentence, a title or the figure in its scene. The top row stays small, and every other figure is data.

Check: 1 display line per page at most, on a site and in an app; 0 section heads above the section step.

#### 19. Space by relationship

Gaps come from intervals named by job, never by eye: tight (a label to its value), near (items of one group), block (a heading to its content), part (the parts of a section), section (one section to the next). In an app they are 4px, 8px, 16px, 24px and 40px; on a site 8px, 16px, 24px, 40px and 128px; in reading 8px, 12px, 20px, 40px and 64px; in a form 4px, 12px, 20px, 32px and 48px. Write them as `gap-(--space-part)`, so a register changes them all at once.

Check: Every gap is one of the five intervals, and things that belong together always sit closer than things that do not.

### Sites

For a page inside Site Column: a small site of one or a few pages. The Editorial page block is built on every one of them.

Before you build a site page:

1. Start from the Editorial page block (`npx antonio-ui add editorial-page`), or put its sections together at https://www.antonio-ui.com/blocks/editorial-page/compose, inside one Site Column (rule 20).
2. Write every section's two-tone heading before anything else; a claim that will not fit one line is two sections (rule 21).
3. Order the page: the hero, then words and pictures in turn, ending on the one action and the questions (rules 23, 25 and 26).
4. Check it at 1440px by 720px and at 390px, in Day and Night, with the business's longest words (rule 12).

#### 20. One narrow column

A small site reads in one Site Column: 440px of content in the middle of the window, 24px each side on a phone, growing to 495px from 1680px. Words never run wider. A picture, a gallery or a tile may break out to 680px from 768px (`md:-mx-30`), and only the hero's picture runs full bleed. No grid of twelve columns, no sidebar.

Check: 0 lines of text wider than 440px; every breakout is 680px and holds pictures or tiles only.

#### 21. A two-tone heading on every section

Each section opens with one sentence at the section size: the claim in the text colour, the rest muted at the same size. The claim says what the section is, the rest says why it matters. It sits 24px above the section's content. When the claim will not fit on one line, the section is doing two jobs.

Check: Every section starts with a two-tone heading at the section step, 24px above its content; every claim fits one line at 440px.

#### 22. One steady beat

Sections sit 128px apart, the same gap all the way down the page (`--space-section` on a site). Space does the separating: no rules between sections, no tinted bands, no backgrounds that alternate.

Check: Every gap between sections is 128px; 0 dividers and 0 background bands between them.

#### 23. A compact hero

The hero is a picture, the display heading, one line and two buttons: the one action and a second way in. Nothing sits under the buttons but opening hours or a line to call. The hero does not fill the screen: at 1440px by 720px, and on a phone, its line and buttons are in view without scrolling.

Check: The heading holds 3 lines at most at 440px; the buttons are in view at 1440px by 720px and at 390px; 0 reassurance lines.

#### 24. One accent word, no italics

The brand colour lands on one word of the hero heading (Text `accent`) and on no other words. Headings are never italic, never in capitals, never filled with a gradient.

Check: 1 accented word per page at most; 0 italic, capitalised or gradient headings.

#### 25. Pictures give the page its shape

A site is words and pictures in turn: a photo with its caption, a gallery two up, a tile with its words inside. Every picture is a Media Slot at a fixed ratio. One with nothing in it yet shows the still halftone, never a grey box, a stock photo or an icon in a circle.

Check: 2 sections of words alone in a row at most; 0 grey placeholders; every picture in a Media Slot.

#### 26. One action, the same words everywhere

A small site asks for one thing: to book, to order, to write. That action has one label, used word for word in the header, the hero and the closing tile. It is the filled button in the hero; the header carries it quieter.

Check: 1 action label per site, the same in every place; 1 filled button in view at a time.

#### 27. Leave the template out

What makes a page look generated is furniture that says nothing about the business: a row of three features with an icon in a circle each, a gradient behind or inside the heading, a badge above the hero heading, a carousel of quotes, figures in coloured cards, emoji in place of icons, shadows to lift cards off the page. Say the thing itself, in the business's own words, with its own pictures.

Check: 0 of the furniture named in this rule on the page.

#### 28. Show the thing on one card

An index of things (pieces, products, rooms, lessons) shows each one on one card: a hairline frame 4px round a well with a dashed edge and a soft top-lit fill, the thing itself inside at rest (a live piece, a photo, a screen), then its name in ink and one muted line under it. The cards sit 12px apart and share one pair of corners, 16px outside and 12px inside. Only the frame's line answers a hover; what is in the well wakes when touched.

Check: Every card in an index has the frame, the dashed well, the name and 1 muted line; 0 icons in a grey box standing in for the thing.

### Words and behaviour

For every screen, in an app or on a site: what it says, and what it does when someone uses it.

#### 29. Say it once, in plain words

Each fact shows once on a screen, in the words the people using it would use, with one name per thing on every screen. Cut any line they can act without: a sentence under a title that says the title again, a caption on something that speaks for itself. A line under a field stays when it prevents a mistake, such as password rules or a date format. Nothing people need sits only in a tooltip, since a finger never sees it. A picture and the list beside it may both show one state (rule 50): the picture says it with light or place, the list with words.

Check: 0 facts written twice in one view; 1 name per thing; 0 lines that could go without anyone acting differently.

#### 30. A button says what it does

A button names its action and the thing it acts on: "Save booking", not "Submit". A window that asks a question answers it with the action: "Delete lesson", not "Yes". Write the buttons before the text around them: with the text covered, the title and the buttons alone should say what happens next. Then add back only what someone could still get wrong. Cancel, Close and Back are clear as they are.

Check: 0 buttons that say only Submit, OK, Yes, No, Confirm, Proceed, Click here or Learn more.

#### 48. Say what will happen, exactly

Short never means less true. Before someone presses, the screen gives the facts that would change their mind: how much it touches (the 4 chosen or all 280), who gets to see or do what, when something ends and what is paid back or still owed, whether it can be brought back and until when. After, it says what is true now: sending, sent or delivered, and what was kept when something failed. Read what the button really does in the code before writing its words. A fact nobody can confirm is asked about, never made up.

Check: Read only the title and the buttons: the right thing is expected every time. 0 promises, dates or amounts the code does not keep.

#### 31. Nothing jumps

What is loading holds the shape of what is coming: one Skeleton at the real sizes, never a second one after it and never the empty state in between. Hover, focus and selection change a colour or a fill, never a size, and never move what is beside them.

Check: 0 sizes, weights, paddings or borders that change on hover or focus; the page keeps its place when the content arrives.

#### 32. One window at a time

A Dialog, Sheet or Drawer never opens another. Use a step inside it, or a page. The one exception is an Alert Dialog, the short question that stops someone losing work.

Check: 0 windows opened from a window, other than an Alert Dialog.

#### 33. A view can be shared

Tabs, filters, sorting and search that change what a page shows are kept in its address, so a refresh, the back button or a sent link opens the same view. A personal setting, such as playback speed, is not part of the address.

Check: Pick a tab and a filter, then refresh: the same view comes back.

#### 34. Colour never says it alone

Whatever a colour says, something else says too: a word, an icon, an underline or a shape. A red figure carries its sign, a changed word its underline, a chosen bar its value or its name. Printed in grey, the screen still makes sense.

Check: 0 facts that go missing when the screen is seen in grey.

#### 35. Names, titles and errors are read whole

A page title, a section's title, an error and the name of the thing on screen wrap onto a second line; they never end in three dots. Only a preview may be cut: the row of a list that opens to the whole thing.

Check: 0 page titles, section titles or errors cut short, with names two and a half times longer.

#### 36. Large text still fits

Text is sized in rem and grows with the size someone set in their browser. What stands side by side wraps when it no longer fits, and nothing runs off the screen. Every screen is tried with the browser's text at 24px, on a phone under a finger.

Check: At 390px wide with 24px text, the page never scrolls sideways and every button can be reached.

#### 37. Money adds up in front of you

Amounts are counted in cents and line up on the right, in figures of one width. A total stands under what it adds up, with the tax and the discount as rows of their own, and changes as someone types. The amount on the last button is the amount on the page.

Check: Add up the lines by hand: every total on the screen, the button and the printed page agree to the cent.

#### 38. A document is one thing, on paper and on a phone

An invoice, a receipt or a letter keeps one fixed page for printing and for its PDF, always on white, with the column names repeated and the pages counted when it runs on. A phone is given the same words laid out for a phone, never the page made small.

Check: Print it from a phone at Night: an A4 page on white, no row cut in two. Read it at 390px: no zooming.
<!-- taste:end -->

## 1. António first

Before you build any UI by hand:

1. **Look.** https://www.antonio-ui.com/r/registry.json lists every piece and block. /llms.txt lists them with one line each. Every page is also Markdown at its address plus .md, like https://www.antonio-ui.com/library/button.md, with its install line, imports, when to use it and an example.
2. **Add what fits.** `npx antonio-ui add <name>`, several names at once if needed. The installer type checks after each add. Then use the piece through its props, in the app's own files.
3. **Start a screen from a block** when one fits (starter-settings, starter-list, starter-overview, sign-in and the rest): `npx antonio-ui add <block>`, or read its .md and compose the same pieces.
4. **If nothing fits, do not build a one-off.** A missing piece is an António gap, fixed in António, not in the app. Stop and log it (see "Gaps" below), then carry on with the rest of the work, or ask the person how to proceed if the screen cannot wait.

Picking a text field with suggestions. Which one: Autocomplete keeps free text, Combobox picks from a closed or creatable set, Search Input queries a view or a global index.

Setting text. Which one: Text for the interface's own lines (a hint, a caption, a figure), Prose for long writing that arrives as Markdown (an article, a policy, help), Code Block for code or a raw record people copy.

Cutting long text to one line with TruncateLine. Where it cuts: keep the part that tells lines apart. The end for titles and messages (the default), the middle for file names (the last part and extension stay), the start for paths (the file at the end stays). Use `cut="middle"` or `cut="start"`; never write a hand-made ellipsis.

Is the app set up? Look for components.json with an "@antonio" registry, or antonio.css beside the app's main CSS file. If neither is there, run `npx antonio-ui init`. It works on a new app and an existing one, looks before it writes and keeps the app's own setup. It needs next 15 or newer with the App Router, react 19, tailwindcss 4, TypeScript with the `@/*` alias and Node 20.18 or newer; if any is missing it lists them and writes nothing. Other frameworks and bundlers are not supported: tell the person rather than working around it.

## 2. Never edit an António file

The pieces (components/ui), the icons (components/icons), the hooks and antonio.css belong to António. Wrap or compose them in a file of the app's own, so an update never loses work.

- To update: `npx antonio-ui update --check` to see what changed, then `npx antonio-ui update --yes`. It never touches a piece the app edited.
- The installer refuses to replace a file the app edited. Use `--replace` only when the person asks for it.
- To read the app against these rules: `npx antonio-ui check` (`--json` for the findings). Fix every break; a line kept on purpose gets `antonio-check-ignore <rule>: why` above it.

## 3. Theme first

- Colours, sizes, radii, shadows and motion come from the theme's tokens. No new values: no hex codes, no colour functions, no bracketed arbitrary values.
- The app's own accent lives in brand.css (`npx antonio-ui add brand`), the only file that sets anything over António: `--brand` and `--brand-foreground`, for Day and Night. A page of another colour comes from `npx antonio-ui add brand --page "#f7f1e6"`, never from `--background` alone: the cards, the frame and the words have to follow it.
- Change the theme before a component. A look that the tokens and a piece's props cannot give is a gap.
- Spacing steps on the 4px scale only: 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64. Nothing between steps.
- Two weights: 400 and 500.
- Icons come from `@/components/icons` only (`npx antonio-ui add icons`). No other icon set. A missing icon is a gap.

## 4. Day and Night, always

- Every screen works in both. Night is the `dark` class on the html element; Day is the default.
- Look at both before you call the work done.
- Never pure black. No Night colour is lighter than #efefef, so text never glares. The tokens already keep both rules; hand set colours are how they break.

## 5. Motion

Pieces carry their own motion: do not add more. When something of the app's own has to move, use the theme's variables: `ease-drum` for things arriving, `ease-even` for resizing or leaving, `duration-overlay` (100), `duration-quick` (150), `duration-move` (300). Nothing moves on page load. With reduced motion, movement stops and content only fades.

## 6. Copy

- No em or en dashes, in copy, comments or docs. Use a comma, colon, full stop or hyphen.
- Sentence case, plain words. Each fact once, one name per thing (rule 29).
- A button names its action: "Save booking", not "Submit" (rule 30). Write it first, then only the words someone would go wrong without.
- Keep every fact that changes a decision: how much, who, until when, how much money, can it be undone (rule 48). Check it in the code; never make one up.

## Gaps

When António has no piece, prop or icon for what a screen needs, add one line to ANTONIO-GAPS.md at the app's root (create it if needed) and name the gap in your reply or pull request:

```md
- 3 Dec 2026, Bookings screen: a calendar that shows a week as columns. Closest piece: Calendar (month only).
```

Say what was needed, where, and the closest piece. Do not build a custom version to fill it.

## Before you finish

- [ ] The last `npx antonio-ui look` was run after the last change, its picture was opened, and all eleven answers are yes. Say in the reply what leads and what you changed after looking.
- [ ] Every bit of UI is an António piece or block, or composes them.
- [ ] Every screen passes the 13 composition rules, checked with worst data.
- [ ] Every screen and page passes the taste rules (14 to 52): something leads, the picture is the page, a shared fact is said once, every size is designed, no size off the ladder, ink first, one signal per box, one display per page, on a site the narrow column, two-tone headings, one beat and one action, and an index shows each thing on one cloth card, each fact shows once, buttons name their action, nothing jumps, one window at a time, and a view survives a refresh.
- [ ] No new colours, sizes, radii or shadows outside brand.css.
- [ ] Checked in Day and in Night.
- [ ] No em or en dashes in anything written.
- [ ] Gaps logged in ANTONIO-GAPS.md and named in the reply.
- [ ] `npx antonio-ui check` shows no breaks (an edited António file is one), and each finding worth a look is fixed or kept on purpose.

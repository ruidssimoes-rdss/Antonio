# Changelog

What changed in António, one entry per release, newest first. Small fixes and changes to the site itself are left out.

## 6.17.2

30 December 2026

### Fixed

- **App Shell**: with the browser's text on Large, a window between two layouts lost its menu, title and actions. The frame now turns from desktop to phone at the same moment as its styles. Sidebar and Data Table follow the same rule.
- **App Shell, phone and tablet**: Save draft, Export and other second actions stay on screen. They used to vanish when a page had a main action in the bar or at the foot.
- **Dialog, Alert Dialog, Sheet and Popover**: long content scrolls inside the box, and Close and the buttons at the foot stay in view. A long word breaks instead of running out of the box.
- **Toast**: an error stays until it is closed, and a message with an action stays `10s`. Your own `timeout` still wins.
- **Invoice Lines**: Escape closes the suggestions and never clears the description.
- **Date Picker**: `name` sends the date with a form, as `yyyy-MM-dd`; a range sends `-from` and `-to`. It takes `aria-describedby`, and a range shows one month on a phone.
- **File Upload**: a dropped file that `accept` does not take is named in the zone and never passed on. New `onRefused` and `refusedText`.
- **Field Set**: never wider than its page on a phone.
- **Form Actions**: buttons wrap instead of leaving the screen.
- **Section Reader**: no longer fails with no sections.

## 6.17.1

30 December 2026

### New

- **Image icon**: a picture, for choosing or adding one.

### Updated

- **Buttons on phone and tablet**: drawn `32px` tall, a main action `36px`, where they were `44px`. The area that answers to a finger is still `44px`. Fields follow, and so do Button `xl` and `icon-xl` and Toggle `touch`. Rows of a menu or a list stay `44px`.
- **Segmented Control**: `32px` tall under a finger, where it was `28px`.
- **Toast**: on a phone it stands above Glass Nav, not on it.
- **`antonio-ui look`**: counts the unseen area around a small control, and points at buttons drawn taller than `36px`.
- **Rule 44, every size is designed**: says how tall a button is drawn.
- **Rule 41, one thing only this product has**: good pictures in a grid are no longer enough. The idea comes from how the real thing is kept, used or counted, and becomes the layout. The check: swap the subject for another trade, and the layout no longer makes sense.
- **Rule 52**: things that belong side by side are one scene, in one light and on one ground, not photographs from many places.
- **`antonio-ui look`**: the question about one idea asks for the same swap.

## 6.17.0

30 December 2026

### New

- **Narrator, `finish="chalk"`**: matte, in one paint of your own (`--orb-1`), with brush marks and paper tooth. It has no highlight and no lit rim. The look so far is `"soft"`, still the default.
- **Narrator, `drawing`**: line art that draws itself on the chalk while the voice speaks. `40s` to draw, `4s` whole, `4s` to dust off, then the next one. It holds when the voice stops, and is whole and still with reduced motion.
- **Read-along Player, `teacher.portrait`**: a face with no ground of its own, which fills its square of glass.
- **`--player-paint`**: the colour of the player's bar. Its lightness is held so it reads in Day and Night.

### Updated

- **Read-along Player**: separate pieces of glass, as in Glass Nav, in place of one slab. The page blurs and fades under them.
- **Read-along Player**: the place is one solid bar, `14px` tall, with no dial. `sentences` and `turns` are still accepted and draw nothing.
- **Read Along Listen**: `narrator` sets the finish, tone, size and drawing of its Narrator.

## 6.16.0

29 December 2026

### New

- **Moods**: ten kinds of screen (Today, Scene, Shelf, Desk, Record, Task, Paper, Sitting, Talk, Welcome), each with what leads, how it uses a large screen and a phone, what stays quiet and what to leave out.
- **Assembly rules, 39 to 47 and 49 to 52**: how pieces become one screen. Something leads, look before you show it, one thing only this product has, the picture is the page, three volumes, every size designed, a shared fact said once, the next step in sight, pages are family, made now and not only tidy, the subject does the work, rows are held together, never a photograph on a photograph.
- **Item Group, `variant="block"`**: a group of rows in one quiet fill, with a hairline between rows. Item Group Head names the group and counts it. Item Media `tile` puts a number or a letter in a column of its own, and shows a dashed place when it is empty.
- **Glass Nav**: three to five places on a bar of glass that floats over the page, light by Day and dark by Night. The open place shows its name on a pill that glides to the next one. On a phone, a finger slid along the bar opens each name. Glass Button and Glass Bar carry the same glass.
- **`--float-corner`**: one corner for every control that floats (Glass Nav, Glass Top, a course's dock). `14px` by default; `999px` makes them round.
- **Glass Top**: the top of a page on a phone and a tablet, with no bar across it. Clear glass buttons at `44px`, `20px` from the edge, float over the page, which blurs and fades under them. A capsule between them names the page once its title has scrolled out of view, and takes you back to the top. On a desktop it stands behind Glass Nav. Clear Button, Clear Group and Clear Panel carry the same glass.
- **Rule 48, Say what will happen, exactly**: how much an action touches, who it reaches, when it ends, what is owed and whether it can be undone, checked against what the code does.
- **`antonio-ui look`**: draws a running page at `320`, `390`, `820`, `1440` and `1920` pixels, in Day and Night, on one sheet with a blurred row that shows what leads. It measures what is cut, hidden, faint, too small or empty, and asks eleven questions about the rest.
- **App Shell, the scene**: with `stage.keep`, the picture and its figure open the page on a desktop too, the width of the page.

### Updated

- **Overview starter**: on a desktop the day opens on its picture, with the days side by side under it. Each day's bookings are held in a block.
- **List starter**: one large line says how many students there are and how many wait. Those who wait are the first group, so no row carries a status.
- **Detail and Settings starters**: they use the width of a desktop. One line says how long there is and how much is left, with the record, its tasks and its history side by side. Every settings section is in the first window.
- **App Shell**: `AppShellLead`, `AppShellColumns` and `AppShellColumn` put a page together on a desktop.
- **Course Frame and Intro Card**: the course's dock and the card's back button take `--float-corner`, so they go from round to `14px` corners.
- **Rule 10**: a checklist may repeat its ticks down a column, since ticking is the job there.
- **Rules 13, 15 and 18**: one line or figure may lead a page in an app at the display size.

## 6.15.3

29 December 2026

### Removed

- **Tinker and Canvas**: `/tinker` and `/canvas` are gone from the site, with the button that opened a piece in Tinker. The pieces and ready screens are unchanged.

### Fixed

- **Attachment, Toggle Group, Trace**: the examples use only icons that come with António, so their code runs once copied.

## 6.15.2

28 December 2026

### Fixed

- **Chat Test**: laid over a longer page in a full window dialog, it stays in view when a touch keyboard opens, and the page behind keeps its place.
- **Chat Test**: it also stays in view when the browser moves the page before the keyboard is up. With less than 384px of height left, such as on a tablet held sideways, the top bar folds to one row and the field stands beside Send, so the question stays in view.

## 6.15.1

27 December 2026

### Fixed

- **Chat Test**: with a touch keyboard open, the top bar stays in view and the answer pad sits just over the keyboard. On a phone held sideways, the answer box stays in view.

## 6.15.0

27 December 2026

### New

- **App Shell, the sheet over the sky**: on a phone a page is a sheet on a picture of your own (`stage`), a Day one and a Night one, to pull up or let down with one large figure over it. Without a picture it is a plain sky, `--sky`. `stage.keep` leaves the picture over the page an app opens on, on a tablet too. A desktop has no picture.
- **App Shell Figure**: one large value on the sky, a line under it, and room for a drawing.
- **Day Line**: a day as one line that rises and falls, with people on it at their hour.
- **Item Count**: how long until a row, or how many, in the place of its picture.

### Updated

- **App Shell**: made for phones and tablets, in the list look with `list={{ icons: true }}` and an icon on every row. A bar of icons at the foot holds the first four pages, Menu and the page's action as a round button. A tablet has one page the width of the screen. From `1280px` it is the list, the bar and the page as before. `phoneLayout={{ layout: "menu" }}` keeps the button at the top.
- **App Shell**: a record on a phone and a tablet has Back at the top and its main button at the foot, in the bar's place (`phoneLayout.footer`). `panel` takes `foot`, `control` and `showTitle`. A takeover rises from the foot of a phone.
- **App Shell**: Back comes on its own on a phone wherever the step before leads somewhere. `phoneLayout={{ back: false }}` leaves it out.
- **App Shell**: rows in the list are `44px` tall under a finger, `28px` with a mouse as before.
- **Theme**: text steps up under a finger, `14px` for `13px`, with headings and figures a step below their desktop size on a phone's sky. Tables on a tablet stay at `13px`, with `8px` at the sides of a cell.
- **Table**: `folds` for more columns than a phone has room for. Under `576px` of its own width, heads and cells with `fold` leave and `TableFold` shows what they held inside another cell.
- **Reconciliation**: each line folds in two where there is no room for five columns, so the amount always shows. Approve is at the foot of a phone.
- **Overview, List and Detail starters, Messages, Week, Invoices**: on a phone each stands on the sky with its own figure. The Overview starter opens on the day; its report is the state `figures`. The Detail starter is one column, its details behind a button.
- **Avatar** `size="xl"`, **Button** `size="face"`, **Checkbox** `look="round"`, **Description List** `layout="icons"` and **Toggle Group** `size="touch"`, for records and sheets.
- **Overview, Detail, List, Messages, Week and Invoices**: the plus and the main buttons do their job, with Undo in the toast: book someone, write to them, move a lesson, add a student, mark a booking paid. Each screen has one main button.
- **App Shell**: the aside rises from the foot of a phone, as a takeover does.
- **Diff Review**: its foot stays in view while a long draft scrolls.
- **Data Table**: Columns leaves on a phone when `phoneRow` is set, where there are none.
- **Stat Card**: a long label in a row of tabs wraps.
- **Toast**: stands over the bar, or over the main button in its place.
- **Icons**: Ticket.
- **Installer**: `antonio-ui check` no longer counts App Shell's phone footer as a second filled button. Version `0.13.3`.

### Fixed

- **Command, Combobox, Tags Input, Filter Bar, Inline Edit**: their fields are `16px` on a phone, so it does not zoom in when one is tapped.

## 6.14.0

27 December 2026

### New

- **Showpieces**, a pack of 22 for a site or a first page, one to a page. They rest until they are touched, and with reduced motion they hold still. `npx antonio-ui add pack showpieces` brings them all.
  - Pictures: **Picture Row**, **Picture Ball**, **Curved Wall**, **Hand Fan**, **Lamp Table**, **Hanging Cloth**, **Dropped Prints**, **Falling Pictures** and **Share Drip**.
  - Things you hold: **Radio Dial**, **Book Shelf**, **Folder Stack**, **Work Pile**, **Bay Window** and **Paper Swallow**.
  - Words: **Sand Words**, **Letter Name**, **Soaked Quotes** and **Sticker Foot**.
  - Whole openings: **Sky Hero**, **Coast Walk** and **Five Suns**.
- **For an assistant**: **Job Tree** shows a job and its branches, with the question on the branch that waits. **Activity Strip** says what is going on at the top of a window. **Spending Limit** is what it has used and where it stops, on one bar you can drag. **Site Fill** fills a form from an address.
- **For an app**: **Setup View** asks one thing at a time beside a picture of what it changes. **Call Card**, **Quick Question**, **Drop Note**, **Slide to Confirm** for a thumb, and **Discount Code** with a price that comes down.
- **For a site**: **Opening Bar**, a bar that opens into its menu. **Page Lines**, a line for each part of a long page. **Price Builder**, **Picture Questions**, **Feature Shows** and **Drawn Squares**.

### Updated

- **One more way to do it**, on the pages of 32 pieces, each installed on its own:
  - Conversation and feedback: Working Line (Spinner), Ask Screen (Prompt Box), Notice Pile (Toast), Rating Bar (Rating), Like Button (Toggle), Copy Menu (Copy Button), Mail Envelope (Empty).
  - Sound: Sound Wheel (Sounds), Sky Orb (Narrator), Record Player (Listen Player).
  - Time and data: Month Cards (Calendar), Day Planner (Timeline), People Chart and Return Chart (Chart), Opening Columns (Stat Row).
  - Getting around: Shelf Search (Command), Short Steps (Stepper), Preview Menu (Context Menu), Account Card (Sidebar), Face Ring (Avatar), Shop Bar (Navigation Menu), Keycap (Kbd).
  - Pictures and reading: Open Shelf (Media Slot), Picture Zoom (Lightbox), Bending Compare (Image Compare), Page Fold (Corner Fold), Spring Wheel (Carousel), Pocket Magazine (Reader), Rising Lines (Prose), Flip Dots (Halftone Field), Mark On Chain (Glass Mark).
- **Tabs**: `variant="edges"`, where the edges follow the tab you choose. **Theme Toggle**: `look="dusk"`.
- **Agent approval**: a Working state with a Job Tree. **Pricing**: build a price. **Site nav**: an Opening Bar on a picture.
- **Listen Player**: the length shows even when the recording is ready before the page.

## 6.13.0

27 December 2026

Every setting here is optional. Without them, a test looks and scores as it did in 6.12.0.

### Updated

- **Chat Test**: `accentCost` is what a missing accent costs, so a score can be 8.5. `marking="each"` marks each answer as it is sent, for practice. A question can carry `why`, a line on the reason, and `link`, where to read it again. `mark` brings your app's own marking, with a note and points.
- **Chat Question**: the same `mark`, `why` and `link`, and `rate` and `onError` for voice messages. `judgeChat` and `chatPoints` help with a score of your own.
- **Answer Field, Word Tiles**: `mark`, your app's own marking.
- **Listen Player**: `rate` for how fast it plays, and `onError`. A recording that does not load says so and can be tried again, and never uses up a play.
- **Intro Card**: `fill`, an opening as tall as the window, with the button and the facts in view. `mediaFocus` is what the picture keeps in view.
- **Toolbar**: `docked`, a bar across the bottom edge of a phone. Course Frame takes it as `barDocked`.
- **Chapter test**: a B1 test with half points, a practice marked as it goes, and a cover as tall as the window.

## 6.12.0

27 December 2026

### New

- **Chat Test**: a test as one conversation. Someone writes, each answer becomes a message of the learner's own that can be pressed and changed, and nothing is marked until it is handed in. The score and what to look at again come in the same chat. `progress` picks a test up where it was left.
- **Chat Question**: one question as a message, in ten kinds: choose one (as rows, as replies to send or as true or false), pictures, find the mistake, match, fill the gap, build a sentence, a voice message, write, and a longer message that is not scored. Chat Ticket is a small timetable or ticket to read inside one.
- **Chapter test**: the screen, from the chapter's picture to the score, playable from six places.

### Updated

- **Listen Player**: `playsLeft` for a test, where a recording can be heard a set number of times.
- **Question**: Question Marks takes `answered`, for a test that is not marked yet.

## 6.11.0

27 December 2026

### New

- **Chapter, two layouts**: Reader for lessons, one column in the middle with the parts beside it, and Open for pages led by their picture, `1200px` wide with the audio and the parts beside the story. On a phone they are the same page.
- **Listen Player**: `look="wave"`, an audio bar with a waveform that fills as it plays. Press it, drag it or use the arrow keys to move.
- **Course Outline**: `look="route"`, a chapter's parts as stops on a line. `fold` closes them behind one row that says where you are.
- **Course Frame**: `width="open"` with Course Columns, `opener` for a page that starts on its picture, and `dock`, the page's actions at the foot once the opener has scrolled away.
- **Reader Story**: a text in two languages, each paragraph with its translation under it. Reader Next has `look="pictures"`.
- **Scene**: `look="pale"` for a wide picture that stays quiet.

### Updated

- **Intro Card**: the picture is the opening. The title stands on it in two tones (`subtitle`), with one button, a round `back` button and a tag. `facts` are grey tags under it. With a score and no picture, the words lead.
- **Scene**: a swell in fine lines on a plate of the brand colour, a different one for each `seed`.
- **Flashcard**: the word alone on a plain card. `media` fills the top of the card when a picture helps.
- **Chapter, Long read, Results**: open on the new Intro Card.
- **Course Frame**: a reading page with a rail stands in the middle of a wide window, and in the sidebar look the tools sit at the end of the top row.
- **Course Outline**: a long title wraps instead of being cut.
- **Exam Part**: the text to read sits in a plain frame, with no shadow.
- **Today**: the greeting stands under its picture. The All units state is gone; the Chapter screen lists a level's parts.
- **Paged Reader, Page Grid**: archived. Section Reader shows a read as a scroll, as pages or as a grid. Both still install for apps that use them.

## 6.10.0

26 December 2026

### New

- **Invoice**: the invoice a customer gets. On paper it is A4, white in Night too, and it prints or saves as a PDF with nothing else from the screen. On a phone it is a page of its own: each line folds in two, and the IBAN and the reference have a copy button of `44px`. Every word on it can be in the customer's language. Invoice Status has the six labels, from draft to paid.
- **Invoice Lines**: the lines as they are written. A description that starts like something sold before offers it with its price, Enter goes to the next box, and an amount is read the way it is typed: `1250,50`, `1.250,50` and `1,250.50` are the same. One VAT rate for the invoice, or one per line.
- **Paper**: A4 pages with a table that runs over them. Column titles come again on each page, a row is never cut, and the total keeps a row with it.
- **Totals**: subtotal, discount, VAT and the total, on one right edge.
- **Invoices**: the screen to write an invoice, send it and get it paid, with what is to come in and what is late at the top. A payment, a reminder and a send can each be undone.
- **Invoice page**: what a customer opens from the email. Paper on a computer, the phone's page on a phone.

### Updated

- **App Shell**: `phoneLayout.footer` pins a figure and its button at the foot of a phone page, and `phoneLayout.back` puts Back before the page's name.

## 6.9.0

26 December 2026

### New

- **Narrator**: a voice that reads for a long time, as a round bubble of soft colour. Each word enters on the left and passes through, and a phrase lifts the deep colour. States `speaking`, `waiting` and `quiet`; tones `cobalt`, `ink`, `sea` and `dusk`. `level` takes a number or a function, and `voiceLevels` reads one from a recording.

### Updated

- **Read-along Player**: a new, calmer bar. It floats over the lesson, the track is a line for each sentence with a dot for each pause to answer in (new props `sentences` and `turns`), and the teacher's face opens the parts, who reads and the speed. The view for just listening shows the Narrator in place of Pulse, with play under it at every size, and its `level` can be a function.
- **Read Along Start**: leaves once the bar is on screen (`started`), so the teacher shows once.

## 6.8.0

26 December 2026

### New

- **Sounds**: 18 short sounds drawn in code, with no audio files. Toy, for games and learning: `success`, `miss`, `complete`, `end` and `shuffle`. Soft, for work apps, each under `0.5s`: `tap`, `on`, `off`, `copy`, `send`, `receive`, `notify`, `saved`, `done`, `undo`, `remove`, `warning` and `error`. `playSound` plays one, `useSounds` draws them ahead, and Sound Toggle turns them off and keeps the choice on the device.

## 6.7.0

26 December 2026

### New

- **Read-along Player**: the controls of a lesson that is read aloud. A teacher's face to press, a bar at the foot with play, skip, speed, parts and teacher, and a view for just listening, where Pulse speaks. At `390px` the bar is `133px` tall. Space plays and pauses, left and right skip.
- **Read Along**: marks the sentence being said on a page that already exists, and the word where words are timed. A press on a sentence plays from there, the page follows the voice, and the transcript shows the exact words.
- **Your Turn**: the pause where a teacher waits for an answer said out loud, with a ring that empties.
- **Read-along lesson**: a screen built from them, with a short recording in two voices.

### Updated

- **Word List, Sentence List**: a row takes an `id`.
- **Brand**: `antonio-ui add brand` writes the lighter selected row of 6.6.0. Version `0.13.1`.

## 6.6.0

26 December 2026

### New

- **Inbox**: messages in groups named for what they ask, beside the open one, with a bar of `tools` over it. What was archived or sent says so in its row, with Undo. Under `576px` of its own width it is one side at a time, with Back.
- **Schedule**: a week by the hour where only what changed stands out: new, waiting or moved. Hours that are off are hatched, with the reason under them. On a phone it is one day at a time, with a dot under each day that holds a change.
- **Diff Review** (in Diff): a rewritten text, read as finished, with a thin underline on what changed. A click shows the old words, why (`reasons`), Undo and Keep. `by` says who wrote it, and the last button sends the text as answered.
- **Messages** and **Week**: two screens built from them, in App Shell's list look.
- **Faces**: a drawn face for each person in the example screens (`npx antonio-ui add antonio-faces`).
- **Rules**: 34 to 36. Colour never says it alone, names and titles are read whole, and large text still fits.
- **Checks**: `npm run check:use` clicks through the screens the way a person does (undo a change and the old words come back) at desktop and phone size, under a finger, and finds anything that runs off a phone, also with large text. It runs on every pull request.

### Updated

- **Theme**: text and control sizes are in rem, so everything grows with the text size set in the browser. At the usual size nothing moves. The selected row is a lighter grey.
- **App Shell**: in the list look, `list.icons` puts icons in the menu, `views` is a menu after the page's name, and the page's name is its `h1`.
- **Overview, List and Detail starters**: one surf school across all three. Overview opens with its figures, a chart titled with what it found, and who is waiting.
- **Data Table**: `phoneRow` takes `media`, a face before each row on a phone.
- **Chart**: `highlight` takes several bars, and the others step further back.
- **Card, Item, Trace**: a long title wraps instead of ending in three dots.
- **Notification Inbox**: an item can carry `actions`, answered in the row, and folds to one line when it is `done`.
- **Chart**: `ChartArea` has `look` (`line`, `quiet`, `forecast`, `range`), and `ChartMarker` and `ChartPoint` name a moment and a value on the drawing. The Chart card says its point in its title.
- **Agent approval**: what each step found, the answer in words, every change old beside new, and buttons only on what is left to decide.
- **Settings screen**: one quiet row per setting, changed where it stands and saved by itself.
- **Select**: `look="quiet"`, a value with no box until it is pointed at. **Inline Edit**: `align="end"`.
- **App Shell**: in the list look, a page that fills its room shows its name and tools on a phone when `phoneLayout.action` is set.
- **Editorial page**: the product's picture is the Messages screen, Day and Night.

## 6.5.0

25 December 2026

### New

- **Brand**: `antonio-ui add brand --page "#f7f1e6"` colours the page. A light colour is the Day page and a dark one the Night page; the other side takes its hue. Cards, menus, the app frame, greys and status colours are worked out from it, with every word checked for contrast. It goes with `--accent`, `--base` and `--contrast`. Version `0.13.0`.
- **Installer**: `antonio-ui check` finds more in `brand.css`: words on the app frame, in menus and on status tints, words on the main button when pointed at, cards that vanish at Night, and a page colour the app frame does not follow.

### Fixed

- **Button, Badge, Bubble, Page Strip**: a brand colour keeps its hue on hover and press, where a brand set by hand turned black and a chat bubble's words washed out.
- **Chart**: the words along the axes read at Night.
- **Switch, Slider, Image Compare, Menu**: the thumb stays white on a coloured page.

## 6.4.0

24 December 2026

### New

- **App Shell**: `look="list"`, a quieter frame: names down the left (`280px`), a `57px` bar with where you are and the page's tools, and the page beside them on one background. Groups stand `20px` apart, Settings opens its pages under it, the account sits at the foot, and an open record is a `360px` column beside the page. Under `896px` the list becomes a menu over the whole screen. Apps on `strip` or `sidebar` stay as they are.
- **App Shell**: `trail`, `list`, `scroll="page"`, `detail` on a foot row, `brand.square` and `phoneLayout.title`, all for the list look.

### Updated

- **App Shell**: Search lists the pages under Settings when it has any.

## 6.3.0

24 December 2026

### New

- **Rules**: five on words and behaviour, `29` to `33`: say it once in plain words, a button says what it does, nothing jumps, one window at a time, a view can be shared. They are on the Rules page, in `/llms.txt` and in the agent skill.
- **Installer**: `antonio-ui check` lists five more things worth a look: a button that does not name its action (English words only), two filled buttons in one view, a window inside a window, a size or weight that changes on hover, and a coloured stripe down the side of a box. Version `0.12.0`.

### Updated

- **Rules**: one filled button in the whole view (`2`), badges outside tables (`6`), rows that open from anywhere on them (`8`), no coloured side stripes (`17`).
- **Chapter**: each fact shows once, and only the main action is filled.

### Fixed

- **Chart**: `ChartArea` shows a point with a gap on both sides as a dot, where it was invisible.

## 6.2.0

24 December 2026

### New

- **Search**: describe what you see or need ("nav top bar", "circle with initials") and up to three pictures come back, each with when to use it. The other matches follow below.
- **Combinations**: eight arrangements made of pieces already here: Top bar, List controls, Page tabs, Account menu, Setting row, Form in a window, Row actions and Chart card. Each has a page with its example, its install line and what it is made of.
- **Tinker** (`/tinker`): pick a mood, then click pieces from the Catalogue to see how they look and behave together. 22 pieces come with settings, only the ones António allows; the others land as their own example. A combination that breaks a rule is marked where it stands, with its fix. Copy it as code, or save it in the browser.
- **Installer**: `resolve` and the MCP tool of the same name answer with up to three options and when to use each. `add` takes a combination and adds every piece in it. Version `0.11.0`.

### Fixed

- **Installer**: `add menu` adds Menu, where it looked for a file that is not there.

## 6.1.0

24 December 2026

### New

- **Page Column**: `bare` on `ReadingColumn` puts a reading page inside a frame of your own: words `560px`, pictures and tables `680px` or the frame's width if that is less, with no padding and no gaps. `width` takes `wide` (`680px`) or `narrow` (`480px`).
- **Installer**: `antonio-ui check` lists a reading piece (Word List, Forms Table, Question and the rest) on a page that is not a reading page, where its text comes out at an app's `13px`. Version `0.10.0`.

### Updated

- **Command**: on a phone `CommandDialog` comes up from the bottom edge as every dialog does, at full height, with the results kept above the keyboard.

### Fixed

- **Theme**: `--surface` is now `--ground-fill`, so an app can have a `--surface` colour of its own.
- **Page Column, Course Frame**: a picture or a table placed straight in the column stops at the frame's edge beside a sidebar.

## 6.0.0

23 December 2026

### Breaking

- **Course Frame, Intro Card, Reader, Section Reader, Question, Exam Part, Word List, Course Outline, Forms Table, Flashcard, Answer Field, Word Tiles, Note**: type and gaps follow the page's register, where they had book sizes of their own. In Course Frame or `ReadingColumn` they read as the rest of the page does: body `17px`, sections `24px`, title `44px`. In a frame of your own they take an app's sizes until it carries `data-register="reading"`.
- **Course Frame**: words are `560px` wide, and pictures and tables run to `680px`.
- **Blocks**: Section header, Feature grid, Steps, FAQ, Site hero, Footer, Portfolio home and Project page are archived in favour of Editorial page. Dashboard header is now part of Overview starter, Table with filters of List starter, Settings of Settings starter, Lesson of Long read and Course home of Chapter. Old names and links lead to the new ones, and copies already in an app keep working.

### New

- **Long read**: a `sidebar` state, key points, steps, a table and words to use.
- **Chapter**: a `home` state, the first page of a course.
- **Overview starter**: Days, Year and By hour on one chart. `state="year"` opens on the year.
- **List starter**: `state="new"` opens the form for a new record, and `phoneLayout` picks how it sits on a phone.
- **Settings starter**: one page or one section at a time, with payouts.

### Updated

- **Prose**: on a reading page a table has a frame and room around its cells, as Table does.
- **Section Reader**: Grid shows three pages side by side from `768px`.
- **Pricing, Site nav, Sign in, Questionnaire, Onboarding checklist, Unsaved changes**: widths and gaps come from Site Column, Site Grid and `FocusedColumn`.
- **Stat Row**: a plain value is `20px` on a reading page.

### Fixed

- **Intro Card**: on a phone a tall card no longer runs past the top of its picture.
- **Reader**: `ReaderNext` shows a count only when there is more than one.

## 5.0.0

23 December 2026

### Breaking

- **Card**: the default look answers where it sits. In App Shell's panel, a dialog, a sheet, a popover or another card it is a section: no box, no padding, a thin rule above. `look="box"` keeps the box. On a page or a site nothing changes, and a card with `onSelect` or `onOpen` keeps its box.
- **Stat Card**: in a panel it is the figure and its label alone, with no box.
- **Table, Data Table**: `bordered` tables inside a boxed card drop their frame and run edge to edge.

### New

- **Page Column**: `ReadingColumn` for essays, lessons and docs (words `560px` wide, pictures and tables `680px`, body `17px`, title `44px`) and `FocusedColumn` for forms and settings (`400px`, controls `32px`). `PageSections`, `PageSection`, `PageRow` and `PageActions` space a page with no gaps set by hand.
- **Theme**: `data-surface` (`panel`, `overlay` or `page`) on a container of your own makes the pieces inside it answer it. Two more registers: `reading` and `focused`.
- **Installer**: `antonio-ui check` finds gaps, widths and type set by hand on a Page Column part, and no longer reports a plain card inside a card.

### Updated

- **Card**: a chosen card wears the lighter hover fill (`5%`, was `10%`) with its darker edge, and a card to choose shows a hairline at Night in a panel.
- **Chart**: bars take their series' colour from the chart's config when they have no `fill`, so they no longer show black at Night. In a panel or a card a chart is `160px` tall unless given a height.
- **Page Header**: a page title in a Site Column or a Reading Column takes the display size and wraps.
- **Accordion**: `15px` on `24px` on a site and in reading.
- **Field**: groups of fields in a panel stop at `400px` wide.

### Fixed

- **Stat Card**: the chosen metric tab shows at Night in a panel.

## 4.10.0

23 December 2026

### New

- **Theme**: `--size-control` (`28px`) and `--size-control-lg` (`32px`), the height of buttons, selects and fields, `--size-control-text` (`13px`), the words in a button, and `touch-target`, which gives a small control a `44px` area under a finger.

### Updated

- **Button**: `busy` shows it is working. Dots take the label's place at the same width, focus stays, and more presses and submits do nothing.
- **Data Table**: `loading` stands grey bars in for the first rows and dims the rows already there. `error` shows what went wrong in the rows' place, and `onRetry` adds Try again, which works while `loading` is set. The words are in `labels`.
- **Dialog and Alert Dialog**: under `640px` they come up from the bottom edge at full width. `phone="center"` keeps them in the middle.
- **Touch**: under a finger, buttons, selects, fields and the rows of menus and lists are `44px` tall. Small buttons, plain icon buttons, tabs and toggles look the same and answer in a `44px` area. A control with a height of its own keeps it, and nothing changes for a mouse.

## 4.9.0

23 December 2026

### Updated

- **António's mark**: a new one, a single line folded into an A. Beside the name it sits on a tile, and on its own it stands bare. The files in `public/brand` keep their names, and the tile is new as `antonio-tile-day` and `antonio-tile-night`.
- **Glass Mark**: draws the new mark, in one colour (`--logo-1`). Its props are unchanged.

## 4.8.0

21 December 2026

### New

- **Theme**: `--info-border`, so an info message has an edge like success, warning and destructive.

### Updated

- **Theme, Night**: softer greys. The page is `#1f1f1f` (was `#111111`), panels and cards `#2b2b2b` (was `#191919`), menus and tooltips `#353535` (was `#222222`). Status colours, cobalt, selection and the quiet greys move with them, solved again for the lighter ground so they read as clearly as before. Every app's Night changes on its next update; Day stays as it was. The theme generator uses the same values from installer `0.8.1`.

- **Icons**: one tone. The lighter second tone inside an icon is gone, and about 80 icons are redrawn as simpler shapes. Every icon is António's own drawing, and the [Icons page](https://www.antonio-ui.com/foundations/icons/set) shows all of them.

### Fixed

- **Page Grid**: inside an `inert` preview it no longer scrolls the page to its current tile or takes focus.

## 4.7.1

21 December 2026

### Updated

- **Theme**: `--radius-tile` is `20px` (was `28px`), for smaller tiles four across.

## 4.7.0

21 December 2026

### New

- **Canvas, app screens**: a board now takes app screens as well as site pages. Start from a starter, or add any app block with `⌘K` as a page of its own, at `1440px`, `1024px` and phone width, in Day, Night or both. A chosen page swaps its screen and its state from the bar, and Compare sets every state of a screen side by side to keep one by its letter. A board's JSON takes pages of kind `app`, and the guide for an assistant lists every screen and its states.

- **Canvas, Show the math**: `M` draws a page's measures over it in every frame: how far apart its sections stand (`128px`, or `64px` where joined), how wide each one is (`440px`, `680px`, or the column with `24px` each side on a phone), and the type step of each line. Anything on no rule gets a red line and what it measures; under each frame, the sizes, weights, distances and widths found, and how many are off. The numbers are the ones `antonio-ui check` reads, kept in one file.
- **Canvas, notes and gaps**: a page or a section takes a note, shown beside it and written into the pick sheet. A gap stands where a piece António does not have would go, at `440px` or `680px`, with a brief in words; the pick sheet lists every gap as a piece to ask for.
- **Canvas, sharing**: the Board menu saves a board as a file and opens one, copies a link that holds the whole board, copies the pick sheet (what was kept, page by page, in words), and hands the board to an assistant with the pick sheet, the board and the guide in one.
- **Canvas, asides**: on a starter, the bar docks an aside beside the page (Details, Activity, none or its own) at `280px`, `360px`, `480px`, `560px` or half the panel, and keeps it when the screen is swapped.
- **Canvas, the board itself**: `⌘Z` and `⇧⌘Z` step back and forward through every change. A page duplicates as an alternative beside itself and the two take letters, renames and goes from the More menu; the board renames from the Board menu. A click on a frame's name brings that frame to the middle as large as fits, `0` fits the whole board again, and `?` lists the keys.

- **Canvas, from board to code**: Copy the page's code, in a page's More menu, writes the page as it would be built: the parts it was laid out with, in order, each in the look that was kept, with the changed words laid over the pack's own. A gap becomes a remark where the missing piece goes. An app page names its screen, its state and the command that adds it.
- **Canvas, try a screen**: Try it, on an app page's bar, hands that frame to the pointer and the keys, so its buttons, menus and fields answer as they do in an app. `Esc` hands it back.
- **Canvas, widths and keys**: the Board menu chooses which widths are on show. The arrows move the choice, up and down a page's sections and across the frames, and `↵` opens the chosen section's words. `Ctrl Y` redoes as `⇧⌘Z` does. With the math showing, the labels grow as the board zooms out, so they read at any zoom.
- **Canvas, a stricter board**: a board with a key Canvas does not know, a page with no frame, the same frame twice, or a picture that is not a path or an `https` address is turned down with the place named. A link that is cut short says so. Words the same as a block's own are no longer kept as changes, and a step that changes nothing is no longer a step to undo.

- **Canvas, a second round of fixes**: a dialog opened from a menu keeps the focus. A bar button pressed with the pointer hands the arrows and Enter back to the board, and Backspace on a button no longer removes a section. Choosing another frame ends Try it, Escape closes what the tried page has open before it hands the page back, and a page handed back returns to rest. Words put back as the block has them are no longer kept as a change. A block used twice on a page keeps each use's words apart in the copied code. A board refuses an empty picture address and a site page that carries a screen's keys.
- **Canvas, adding in place**: the section under the pointer, and the chosen one, carry a plus on their lower edge; a block added from it lands right below. A note's card opens the note on a click. The widths on show have their own button on the dock, and the Board menu no longer repeats what the bars already hold. With the math showing, a width that repeats down the page is named once, so its label never sits on a gap's.
- **Canvas, the board as an instrument**: the board is a mat a tone under the page, greyer in Day and deeper in Night, so a Day frame and a Night one both stand off it. The mat is cloth: lit from its top edge, with a fine grain over it that stays with the window. The bars are frosted and read as a different material from the frames beneath, lifted by the paper shadow in Day and by their lighter fill in Night. What is chosen has a `1px` cobalt line. The plus on a section's edge is a quiet pill, shown only in the frame the pointer is over or the choice was made in. The dock's icons share one weight; the widths on show are rows with a tick. In the bars, pickers have no box at rest and a section's width reads in mono (`440px`). Frame names are `12px` callouts, the widths in mono, close to the frame's top edge. Compare sits on the same mat, its controls on a frosted bar. A frame keeps the same lift off the mat at any zoom, a note beside a section is no longer cut at the frame's edge, and what Show the math counted reads as a mono readout. The math itself is drawn as hairlines with a tick at each end and a small figure beside them, the figure in cobalt and its name quiet; only what is on no rule is filled, in red.
- **Canvas, the look of the board**: frames have rounded corners, a hairline and a soft shadow; a page's name and letter stand over its first frame, and each frame shows its width and a sun or a moon. What is chosen is outlined in cobalt. The board's name sits at the top left and renames on a click; copy a link and hand over sit at the top right. The bars are icons: each one says its name and its key in a tooltip when the pointer rests on it, and words stay only where an icon would be a guess. The dock gains a Math button and zoom in and out, and what Show the math counted shows on a card under each frame.

### Updated

- **List starter**: `state` shows the page under strain. `long` doubles the rows and makes names and owners two and a half times as long, `empty` is a workspace with no project yet, `error` is the list that did not load, `open` has a row open in the right panel.
- **Overview starter**: `state` takes `long`, `empty` and `error` the same way: long labels and figures in the millions, a new workspace with nothing to chart, and the overview that did not load. Each day's bookings are held in a block.
- **Detail starter**: `state` takes `long`, `empty` and `error` too: three times the tasks with long names, a record with no tasks and no activity, and the record that did not load. Its parts are exported: `StarterDetailInspector` and `StarterDetailActivity`.
- **Starters**: all four take `aside`, an App Shell aside docked beside the page; `null` leaves the page without one.

### Fixed

- **Data Table**: on a phone, a row that opens keeps a long title at the start of the line, not centred.

## 4.6.0

21 December 2026

### Updated

- **Theme**: new `--radius-tile` token, `28px`. `cloth-frame` is now one surface: the card colour, `28px` corners and a hairline edge that firms on hover, with no padding and no inner frame. `cloth-well` no longer draws a frame of its own; it clips its content to the corners it sits in.

## 4.5.0

20 December 2026

### New

- **Editorial page**: a wide product site (state `wide`), across the whole window instead of the column. Twelve columns up to `1536px`, `32px` apart. Each section opens with one sentence in a rail on the start side, its first words in the text colour and the rest muted, and it stays in view while the section scrolls past; the content runs from the fifth column. Heads are one tone, `36px` at the display weight, the hero `48px` with its one accented word. A ruled line for what is new, the screen in frosted glass on a picture band, what the product does as rows two up with an arrow, the ways in with a count at their foot, plans side by side, questions and a footer on the same lines. On a phone the sentence sits above its heading and the screen keeps a readable size. Exported as `EditorialProductWide`, with its data type `EditorialWide`.

### Updated

- **Screen Stage**: `look="glass"` sets the screen in a frame of frosted glass, `12px` of it, for a screen on a picture.

## 4.4.0

20 December 2026

### New

- **Canvas**: a board for laying out a page with António's own blocks, at /canvas. The page shows at `1920px`, `1440px` and phone width at once, in Day, in Night or in both, each one the real page at its true width. A board opens on a page to start from and never blank. `⌘K` adds a block under the chosen section; sections drag into a new order, duplicate and go; a double click changes the words in place and a section's picture can be swapped. Compare looks sets a section's looks side by side with the same words, at `1440px` or phone width, in Day or Night, and a letter keeps one. A board is plain JSON: copy it out, load one back in, and a board that is wrong says where and what would be right. Boards stay in the browser.

### Updated

- **Editorial page**: four parts take a `look`. `EditorialWideScreen`: `window` or `stage`. `EditorialTools`: `tiles`, `plain` (marks with no tile) or `three` (three up, out to `680px`). `EditorialWays`: `rows` or `split` (one frame split in three, out to `680px`). `EditorialPricing`: `open` or `frame`. The first of each is the default, so pages already built do not change.

## 4.3.0

19 December 2026

### New

- **Editorial page**: a fuller product home (state `fuller`). The hero opens on the brand's sphere, the product's screen runs `680px` wide right under it, what the product does sits two up with a mark on a small tile for each, the ways in are rows in one frame with an action at the end of each, and plans sit side by side at `680px` between two hairlines, the one to look at first on the muted fill. Each part is exported: `EditorialWideScreen`, `EditorialTools`, `EditorialWays`, `EditorialPricing`, and the whole page as `EditorialProductFuller`.

### Updated

- **Screen Stage**: `look="window"` shows the screen itself in a hairline frame, cut flat at its foot, `16:9` from `768px` and `4:3` on a phone, where the screen keeps a readable size and runs off the end.
- **Editorial Hero**: `mark` puts the brand's sphere over the words in place of the picture.

## 4.2.0

19 December 2026

Rules for taste, written for the agents that build with António.

### New

- **Taste rules**: 14 more rules, each with a check that passes or fails. For every screen: content, not styling, on a piece; every size a step on the ladder; ink first; one signal per box; one display per page; space by relationship. For a small site: one `440px` column, a two-tone heading on every section, sections `128px` apart, a compact hero, one accent word and no italics, pictures that give the page its shape, one action with the same words everywhere, and no template furniture. On the Rules page, in /patterns/rules.md and in /llms.txt. `npx antonio-ui check` already reads rules 15 to 18.
- **Agent skill**: carries the taste rules in full, with the steps before a site page. `npx antonio-ui add skill` brings the new version.

## 4.1.0

19 December 2026

The 4.0.0 rules, carried into every piece, and a check that reads them in an app.

### New

- **Check**: `npx antonio-ui check` reads five more rules and lists them as worth a look: more than one display line on a page, a type size off the ladder, display type or a figure at weight `500`, a name or value in the muted grey, and two signals on one box. Needs installer `0.8.0`.

### Updated

- **Popover, Menu, Select, Hover Card, Toast, Dialog, Alert Dialog**: one signal each. In Day a floating surface has its shadow and no edge; in Night its lighter fill. `--popover-border` is transparent in both.
- **Dialog, Alert Dialog, Sheet, Drawer, Form, Questionnaire, Peek Card**: titles at the section step, `15px` on `20px`, instead of `16px`.
- **Text**: `variant="title"` takes the lead step, `15px` on `20px` in an app and `20px` on `28px` inside Site Column.
- **Field**: a legend takes the section step. **Empty State** at page size, **Error State** at page size and **Inline Edit** titles take the section and page title steps.
- **Stat Row**: framed values are `20px` at weight `400`; plain values take the section step.
- **Banner, Copy Button, Screen Stage, Brand Sphere**: wells show their fill and no edge.
- **Attachment, Document Viewer, Split Layout**: the edge is `--raised-edge`, so in Night the raised fill is the one signal.
- **Chart**: the tooltip is a floating surface, on the popover fill with its shadow.
- **Pricing**: prices take the figure step, `28px` on `32px`, so the page keeps one display line; "a month" is muted.

## 4.0.1

19 December 2026

### Fixed

- **Dialog, Drawer, Popover, Menu, Select, Combobox, Number Field, Scroll Area**: now on Base UI `1.10.0`, with steadier focus in open popups, popups that flip to the roomier side, and fewer hydration warnings. Run `npx antonio-ui update` to pick it up.

## 4.0.0

19 December 2026

One type scale with two registers, surfaces you can see, and text that leads with ink. Every screen changes, so this is a major version: run `npx antonio-ui update` and look at each app before it ships.

### Breaking

- **Text**: the default is now the text colour, not muted. Muted is asked for with `variant="muted"`, and is kept for dates, counts, captions and help text.
- **Type**: one scale with an app register and a site register. In an app: body `13px` on `16px`, section heads `15px` on `20px`, page titles `20px` on `28px`, figures `28px` on `32px`. Inside Site Column: body `15px` on `24px`, section heads `24px` on `32px`, display `36px` on `40px` (`30px` on `36px` on a phone). Display type and figures are set at weight `400`, labels at `500`.
- **Surfaces**: each step is visible. Day cards are white with one hairline at `8%`; Night cards are `#191919` on the `#111111` page with no edge. Every box carries one signal, a fill, an edge or a shadow, never two. Hover is `5%` and selected `10%` (Night `9%` and `15%`).
- **Inter**: now served from the app, with open digits and a tailed l. `npx antonio-ui init` adds the font file (about `100 KB`, SIL OFL 1.1) beside the root layout and loads it with `next/font/local`. An app that loads Inter from Google keeps the stock letters, and the installer says how to switch. Needs installer `0.7.0`.

### New

- **Intervals**: spacing steps named by job, tight, near, block, part and section, read as `gap-(--space-part)`. App: `4`, `8`, `16`, `24`, `40`. Site: `8`, `16`, `24`, `40`, `128`.
- **Text**: `accent` sets one word in a colour of the site's own, lifted in Night so it stays readable.

### Updated

- **Stat Card**: the figure is in the text colour at rest, at `28px`. The tab row lines its words up with the page's edge, and the chosen tab shows one signal.
- **Card**: a section's title is at the section size, and a section that holds a Data Table drops its rule.
- **Page Header**: display titles are trimmed to their cap height and hang their first letter on the text edge below.
- **Media Slot**: an empty slot shows a still halftone instead of a grey box.
- **Peek Card**: its two halves sit side by side only when the card is `576px` wide or more, so it stays inside a `440px` column.
- **Overview starter**: a visible page title with its action, figures on the page's edge and `40px` between parts. Each day's bookings are held in a block.
- **Editorial page**: no italic in headings; one word takes the brand colour. How it works stays in the column. A new footer with the brand, Contact and Find us, a still halftone band, the year and Back to top. The reassurance line under the hero's buttons is gone.

## 3.27.0

18 December 2026

The Editorial page makes more kinds of site, all in the same narrow column.

### New

- **Fuller page**: nine more sections for the Editorial page, to take as a site needs them. A statement at the display size, figures two up, names as words or logos, people with a small portrait, a journal with the newest post as a tile, a history by year, a price list in groups, Find us with opening hours on a card, and one field to sign up.
- **Feed**: a page for anything that comes in a stream, such as listings, posts, openings or events. A filter by kind, the newest entry whole, the rest as compact rows with a small picture, and a way to follow by email.
- **Compose an Editorial page**: a page on the site to put an Editorial page together. Tick the sections a site needs and move them into order. A ticked section lands where it reads best, two lists or two picture grids back to back are named, and one button arranges the page. The page draws itself as you go, on a phone or a desktop, and under it sits its code, or the same page as a prompt to paste to a coding agent. The address holds the choice, so a page can be sent as a link.
- **Entry**: the page a feed row opens. The lead picture with four small ones under it, the title, four key figures, the other facts as rows, the words, who to ask with what happens next, and more entries as tiles. The pictures open in the Lightbox.

### Updated

- **Editorial page**: a second hero, full bleed. With `bleed` on the hero's media, the picture runs the whole width of the window behind the header and fades into the page, with the words under it in the column. `align: "center"` centres the words at a larger size, `56px`. `fade: false` keeps the picture whole and sets the words on it, dark or light as the picture asks, in Day and in Night. The first hero stays the default. Four new states show them.
- **Media Slot**: `bleed` takes the slot out of its column, `720px` tall, fading slowly into the page; `fade={false}` keeps it whole, `800px` tall. `srcDark` is the picture's Night version: given, the two change places with the theme. The Editorial page's full bleed states now show a halftone sky in Day and Night. Button `variant="surface"` is for a button on a picture: the page's own colour, never see-through. The composer offers the hero's looks (standard, full bleed, centred, no fade) when the hero opens the page, and the code and the prompt carry the pick; `EditorialHero` takes `media` and `align` over its data.
- **Page Header**: a title takes `size="hero"`, `56px` on `60px` from `768px`.
- **Editorial page**: the section that opens a page without a hero can lead it. Wrapped in `EditorialLead`, its heading takes the display size. The sign-up forms now answer with a line once sent.
- **Editorial page**: every section heading now sits `24px` above its content. Three sections sat `40px` away and one `32px`.

## 3.26.0

17 December 2026

One accent in, a whole theme out. António now works an app's colours out for it, Day and Night, and checks that they read.

### New

- **Theme generator**: `npx antonio-ui add brand --accent "#0f766e"` writes the app's `brand.css` from one colour. It finds the Day and Night values that read at `4.5:1`, picks light or dark words for buttons, and carries the accent to Primary, the focus ring, the range, selected text, the current row and chart marks. Text, surfaces, edges and status colours stay as they are. Needs installer `0.6.0`.
- **Base and contrast**: `--base warm` or `--base cool` tints the greys. `--contrast soft` or `--contrast high` sets how strong edges, marks and muted text are. Left out, both stay as António has them.
- **Brand check**: `npx antonio-ui check` now reads `brand.css` and fails a pair that is hard to read, such as pale words on a pale button, hand written files included.

### Updated

- **Chart**: heat cells and matrix columns read a new token, `--mark`, so an accent reaches them. With no accent they look as before.

## 3.25.2

16 December 2026

Small sites are calmer on big screens.

### Fixed

- **Site Column**: on screens `1680px` and wider the column now grows by an eighth, to `495px`, instead of a quarter. Type and spacing grow with it, so text reads about 10% smaller than before on a big screen. Below `1680px` nothing changes, and `grow={false}` still keeps it at `440px`.

## 3.25.1

15 December 2026

Fixes from the first services site built on the Editorial page.

### Fixed

- **Segmented Control**: options no longer squeeze into each other when there are more than fit. The track keeps its options' width and runs past the edge, so a row that scrolls sideways shows them all.
- **Editorial page**: the filter on What we can do is now a row of options that wraps onto a second line, so seven or more services all show. Ask about this goes to the contact action's address, and the enquiry takes its place from it.

### Updated

- **Editorial page**: `home` links the logo to the home page from any page. `hero.call` adds a second way in beside the open line, such as a phone number with a `tel:` link (footer links take `tel:` too). The enquiry has a hidden trap field, passed to `onSend` as `website`: a request that fills it came from a bot.

## 3.25.0

15 December 2026

Editorial page now makes a services business's site of two pages, with a stepped enquiry as its one action.

### Updated

- **Editorial page**: two new states, Services home and What we can do, for a trade, a practice or an installer. Services home: the hero, with an open-now line from the opening hours; the services as a numbered index that opens in place, each with Ask about this; a customer's words with the figures under them; examples as a two-up of tiles with the words inside; plans; the enquiry; questions. What we can do: a filter by service and every example as a tile at `680px`, then one line on to the enquiry. The enquiry asks a few short questions one at a time on a Peek Card, the request filling in on the right, then the details and Send; a question can change with an earlier answer, and Ask about this starts it with that service. `onSend` hands the finished request to the site, such as a route that emails it. New sections: EditorialServiceList, EditorialProof, EditorialExamples, EditorialEnquiry; whole pages: EditorialServicesHome, EditorialExamplesPage. `hero.hours` adds the open-now line to any state. The other states are unchanged.
- **Media Slot**: `caption` puts a name and a detail inside the slot, over its foot. Over a picture the words are white on a soft shade; over the empty slot they keep the page's colours.
- **Theme**: `--on-scrim`, white in both themes, for words over a picture.

## 3.24.0

14 December 2026

Editorial page now makes a small product site of more than one page, in the same `440px` column.

### Updated

- **Editorial page**: two new states, Product home and How it works. Product home: the hero, a screen of the product in Day and Night, features as a two-up gallery of screen close-ups with captions, plans on one Peek Card that switches between them, the invitation and questions. How it works: a numbered list of the steps, then each step with its label, heading, words and screen. `pages` puts the site's pages on the header's tray (a menu on a phone), `account` gives the header its own action such as Sign in, and `wordmark` stands in for the mark and name in the header and footer. New sections: EditorialScreen, EditorialFeatures, EditorialPlans, EditorialSteps; whole pages: EditorialProductHome, EditorialHowPage. The one-page site is unchanged.
- **Media Slot**: pictures load lazily; `loading="eager"` for the first one on a page. The hero's loads at once.
- **Screen Stage**: `src` is optional: left out, the stage shows its empty window, a placeholder until the real screen is added. Screens load lazily.

## 3.23.0

13 December 2026

Reading and Learning now share one page: a book page with a real type scale, ink body text, a drawn picture and no toolbar at the foot.

### New

- **Note**: a tinted aside in the text, `info`, `warning`, `success` or `destructive`, with its icon and title. No edge, corners `16px`, text at `16px` on `26px` in ink. Lessons use it for Good to know and Watch out in place of Alert.
- **Scene**: a still picture drawn in the brand colour, a sun over bands, its layout taken from `seed`. Replaces Halftone Field as the cover of Learning and Reading pieces.
- **Theme**: a book type scale: `text-book` (`17px` on `28px`), `text-book-lead` (`20px`), `text-book-section` (`24px`) and `text-book-title` (`44px`), with smaller steps for phones.
- **Section Reader**: `SectionReaderContents`, the sections as a rail of links with the current one on a brand rule.
- **Question**: `QuestionChoice` (choose one: framed rows `48px` tall with keys A to D, number keys pick), `QuestionPrompt` (the question at `20px`), `QuestionMarks` (one dash per question) and `QuestionDisc`; `marks` and `end` on QuestionList.
- **Course Frame**: `rail` puts a column `200px` wide beside the text from `1024px`; `brand` shows the app's mark in the top row of a home screen.

### Updated

- **Intro Card**: a new default `look="page"`: no box, the title at `44px` (`32px` on a phone), a lead at `20px`, a wide Scene with the paper card floating on its corner, points on a rule and actions `44px` tall. `media={false}` leaves the picture out. `look="card"` keeps the earlier card.
- **Section Reader**: the text at `17px` on `28px` in ink; sections numbered 01, 02 in the brand with their titles at `24px`; the switch and tools `36px`.
- **Reader**: ReaderSection's text is ink, not grey; the opener and the next list use Scene; ReaderTable takes the size of the text around it.
- **Prose**: `size="book"` for reading at length.
- **Question, Question Feedback**: answered rows carry a filled disc, and an answer without a result (an exam not yet marked) stays quiet; feedback is a tinted box; the kind is a quiet line over the question.
- **Exam Part**: a done part is a row with a disc, a locked part a dimmed row; the current part's title is `24px` and its passage reads at `16px` on `26px` in ink; `foot` holds Hand in on a phone.
- **Course Frame**: the top row is `56px` across the window with `36px` buttons; the text column is `680px`. With a sidebar on a phone, tools are no longer shown twice. CourseHeading is on the book scale, with `size="task"` at `36px`; CourseSection headings are `24px`.
- **Course Outline**: rows `64px` tall, titles at `17px`, a disc for done, the current number in the brand, locked rows dimmed with Locked.
- **Answer Field, Word Tiles, Listen Player**: `48px` field and Check, `40px` tiles, a `44px` play button; results in a tinted box.
- **Word List, Forms Table, Stat Row, Timer, Flashcard**: larger type and `40px` listen buttons; Timer is a muted pill `36px` tall; Flashcard is a picture with the word on a floating paper card, no pile.
- **Course home, Chapter, Lesson, Results, Word**: on the Intro Card's page look, with a rail from `1024px` and Notes in place of Alerts.
- **Practice, Exam, Flashcards**: no toolbar at the foot. Practice and Exam keep one dash per question in a sticky row; the Exam's row holds the Timer and Hand in part, which moves to the end of the part on a phone. Flashcards' answers sit under the card, `48px` tall.
- **Long read**: on the lesson's page (Course Frame, Intro Card, Section Reader with Scroll, Pages and Grid, the contents rail) in place of the paper sheets and the foot toolbar. Search opens as a Command dialog. States are now Scroll, Pages, Grid and Search.

## 3.22.0

12 December 2026

### New

- **Timer**: the time left on a test, for a Toolbar. Counts down from `duration` or shows `remaining`; paused, the last `warnAt` seconds in the warning ink, and time up with `onTimeUp`.
- **Icons**: Bookmark is now part of the kit.

### Updated

- **Section Reader**: `lang` per section for its title everywhere it shows; `marked` and `onMarkedChange` add a bookmark per section; the Grid's cards no longer put the miniature inside a button.
- **Intro Card**: `breakout` starts at `1024px` instead of `768px`; points and actions can show together, and a point takes `lang` and a node title.
- **Forms Table**: with more than four sets, the phone switch scrolls instead of clipping.
- **Word List**: `href` per word makes the word a link over its row, with `link` for the app's own link component.
- **Question, Question Feedback**: `result="almost"` for a slip of an accent or a letter, in the warning ink. Answer Field and Word Tiles use it.
- **Exam Part**: `labels` for its part name and eyebrow.
- **Exam**: the time left is a Timer.

## 3.21.0

12 December 2026

### New

- **Answer Field**: a typed answer with Check. Case, spaces and end punctuation never count, `accept` takes other right answers, and a miss only on accents shows as almost with the letters to fix underlined. `AnswerScene` sets up a reply; `markAnswer` is exported.
- **Listen Player**: one short recording in a framed row with play, progress, a 0.75x take and play again. Plays `src` itself, or calls `onPlay` for text to speech.
- **Word Tiles**: build a sentence from sorted words with distractors, marked like Answer Field.
- **Icons**: Pause.

### Updated

- **Practice**: a Language state with write, reply, listen and write, and build the sentence; the waiting questions use Answer Field and Listen Player.

## 3.20.0

12 December 2026

### Updated

- **Theme**: Tints of a colour keep their colour instead of turning grey. Each one is a solved colour and alpha for its theme's page, at the same lightness as before, so text contrast is unchanged. In Night, selected text, `--cobalt-subtle` and `--cobalt-border` read as cobalt, and `--destructive-subtle`, `--destructive-border` and `--success-border` are richer; in Day, `--success-subtle` and `--success-border` are. New token `--info-subtle`.
- **Badge, Word List**: The status look's info tone sits on `--info-subtle`, like the other tones.

## 3.19.0

12 December 2026

### New

- **Learning pack**: a new pack for courses and lessons. Add it with `npx antonio-ui add pack learning`.
- **Course Frame**: the frame of a course's screens. A quiet top row with back, the tools and the theme, or the same content in App Shell's sidebar look with `sidebar`. `bar` floats a Toolbar at the foot for a task's actions.
- **Intro Card**: a wide card that opens a lesson, a chapter, a word or a result. A picture with a floating paper card, the title and two key points or actions. `breakout` runs it `160px` past the text column from `768px`.
- **Stat Row**: a few figures over their labels, plain inside a card or `look="framed"` as a strip.
- **Question**: practice and exam questions on one scrolling page. Answered ones fold to a line with a tick or a cross and open to show why; `upcoming` shows the rest dimmed or folds them. QuestionGap for fill the gap, QuestionFeedback for the line under an answer.
- **Exam Part**: one part of an exam. A handed in part folds to a row, the current one carries its text as a paper card, the next one shows locked.
- **Section Reader**: a read in sections as a scroll, as one section a page, or as a grid of pages, switched by a Segmented Control under its opening. No toolbar and no book spread.
- **Word Card, Word List**: words to learn with their meaning, status and listen. SentenceList for sentences with their translations.
- **Forms Table**: a word's forms by set, such as a verb in every tense. One table from `560px` of its own width, one set at a time below.
- **Course Outline**: lessons or chapters in order, with done, current (with Progress), next and locked.
- **Flashcard**: a word to recall on its pile, with the meaning and a sentence once shown.
- **Course home, Chapter, Lesson, Practice, Exam, Results, Verb forms, Words, Word, Flashcards**: ten blocks for a course, each with and without a sidebar.

## 3.18.0

12 December 2026

### Updated

- **Theme**: Text has two greys, `--foreground` and `--muted-foreground`. `--quiet-foreground` is now a mark colour for separators, chevrons and dots (Day `#8e8e8e`, Night `#6f6f6f`), and every piece that set quiet text now sets it in the secondary grey. Selected text is a cobalt tint (18% Day, 28% Night) instead of the browser's blue. New tokens `--panel-shadow` and `--panel-edge`.
- **App Shell**: The panel is lifted off the frame by one soft shadow in Day instead of a hairline; in Night it is `#131313` with its edge and a 4% top light. The sidebar look's breadcrumb is plain text, with no fill or edge. New `navScroll="section"` keeps every section's row in place and scrolls the open section's pages between them; `"list"`, the default, scrolls the whole tree as before.
- **Text**: `variant="quiet"` is 12px in the secondary grey.
- **Button**: The demo opens on the Default size.

12 December 2026

### Updated

- **App Shell**: Closed sections in the sidebar and the Search field's label read at full muted grey (4.5:1 or better in Day and Night). The Search key cap reads Ctrl K off a Mac and hides on touch screens (new export `useSearchShortcut`). The top row's tab is left out when it would be empty, and the sidebar scrolls the current page into view after every navigation.
- **Calendar, Date Picker**: Weeks start on Monday and dates read the UK way (`en-GB`); the month buttons are named "Previous month" and "Next month". `locale` and `weekStartsOn` still override.

### Fixed

- **Rating**: Chosen stars draw solid instead of as outlines, in Rating Display too. Any icon given `fill="currentColor"` fills its filled parts.
- **Error State**: The page size title sits on a `28px` line, so a title that wraps no longer overlaps itself.
- **Chart**: Shows the focus ring when Tab lands on it.
- **Paged Reader**: `continuous` shows at any width and opens on the current page; a page that scrolls fades its foot while more sits below, so no half line shows.
- **Label**: Dims with its Field when the Field is disabled.
- **Menu**: Escape hands focus back to the trigger at once, in the dropdown and the menu bar, so a quick Enter no longer runs the highlighted item.
- **App Shell**: Its panels' ids are unique, so two shells on one page never share one.
- **Command**: `CommandDialog`'s hidden title and description sit inside the popup.

## 3.16.1

11 December 2026

### Updated

- **Status Dot**, **File Upload**, **Stepper**, **Pulse**, **Orb**, **Screen Stage**, **Portfolio home** and **Project page**: Now Stable, as real apps use them.
- **Today**: Now Experimental, as no app uses it at the moment.
- **Catalogue**: Experimental items no longer carry a tag on tiles, rows, Search or the page's breadcrumb. They install and work as before; the list's Used by column shows "None yet".

## 3.16.0

11 December 2026

### Updated

- **Command**: `size="lg"` on the dialog makes it `640px` wide with a `40px` field and a taller list; add `CommandFooter` for key hints.
- **App Shell**: In the sidebar look, the fold button's tooltip opens above the tab, so it no longer covers the breadcrumb.

## 3.15.0

11 December 2026

### New

- **App Shell**: `look="sidebar"` drops the top strip. The mark, Search and the nav sit in a `280px` sidebar with the theme switch at its foot; the panel stands `4px` from the window's edges with `16px` corners, and its top row starts with a tab holding the fold button and the breadcrumb.

### Updated

- **Theme**: In Day, the frame App Shell's panel sits on is `#f5f5f5`, down from `#ffffff`, so the white panel reads as a panel.
- **Glass Mark**: Now Experimental.

## 3.14.2

11 December 2026

### Fixed

- **Document Viewer**: Under `320px` wide, the toolbar keeps the file name, Rotate, Full screen and your tools; the zoom buttons and page count step out instead of running into each other.
- **Code Block**: Tabbing onto a code box that scrolls now shows the focus ring.
- **Project page**: On a wide screen the name starts `128px` down, so the screen shows in the first view.

### Updated

- **Glass Mark**: Rests until the pointer moves over it. `drift` brings back the slow stir from load.

## 3.14.1

11 December 2026

### Fixed

- **Theme**: In Night, the frame App Shell's panel sits on is `#0b0b0b`, up from `#050505`, so it never reads as black beside the `#111111` panel.

## 3.14.0

11 December 2026

### Updated

- **Data Table**: `evenColumns` gives every data column the same width, sharing the frame.

## 3.13.0

11 December 2026

### New

- **Installer**: `suggest` says what António has for an app: archived pieces it still has and what replaced them, what is new since it last took any, and the pieces that go with the ones it uses. The MCP server gains the same as a `suggest` tool.

### Fixed

- **Paged Reader**: On the first and last page, the page number sits on the same line as the facing page's.

## 3.12.0

11 December 2026

### New

- **Resolve**: Say what a screen has to do and get the piece that answers it, why, and the runner-up: `/resolve?intent=pick a date range`, or `npx antonio-ui resolve "pick a date range"`. The same ask gets the same piece every time. Pick rules say when a nearby ask belongs elsewhere: a long or searchable list gets Combobox over Select, a destructive confirm gets Alert Dialog over Dialog.
- **MCP server**: `npx antonio-ui mcp` gives agents three tools: `resolve`, `example` (a piece's page as Markdown) and `install`.

### Updated

- **Search**: An ask typed in Search shows its best match first, with the piece it was picked over.
- **/llms.txt, agent skill**: A Pick by intent list: each piece, the asks it answers and when to use another.

## 3.11.0

11 December 2026

### Breaking

- **Autocomplete, Inline Select, Menubar, Native Select**: Archived. Their pages lead to the piece that does the job (Combobox, Select, Menu, Select), and `npx antonio-ui add` with an old name adds the replacement and says so. Apps that already have them keep working: the files stay in the registry.
- **Hold to Confirm, Scroll Progress, Site Column, Split View**: No longer pieces of their own. They stay as parts of what uses them, and their pages lead to Confirm Popover, Scroll Area, the Editorial page block and Split Layout.

### New

- **Catalogue**: One page for every piece and block, grouped by job (Frame, Forms, Data, Content, Overlays, Feedback, Conversation, Site) and filtered by kind, job, pack and status. Filters live in the address, so a view can be shared. It replaces the Library and Blocks indexes; the sidebar lists the core pieces only.
- **Packs**: Reading, Business, Assistant, Marketing and Ambient, the pieces and blocks for one kind of app, each with one install: `npx antonio-ui add pack reading`.
- **Experimental**: New pieces and blocks arrive marked Experimental and may still change. One becomes Stable once a real screen uses it.
- **catalogue.json**: Every piece, block, pattern and foundation with its job, pack, status, parts, the screens that use it, its old names and what replaced it, at `/catalogue.json`.
- **Installer**: `list` prints the catalogue by job (`--json` for agents), `add pack <name>` adds a pack, and `check --usage` writes the António pieces each screen uses to `antonio-usage.json`.

### Updated

- **Search**: Finds pieces by the words people use for them ("modal" finds Dialog) and lists the pages opened last.
- **/llms.txt, agent skill**: Pieces and blocks listed by job, core and stable first, experimental apart.

## 3.10.0

10 December 2026

### Updated

- **Activity Calendar**: Left to right by default, as a heat map: one column per week with today on the right, Mon, Wed and Fri named, month names along the top, `12px` squares. A year (`weeks={53}`) fits in `848px`; in less room the weeks scroll sideways and open on today. `orientation="vertical"` keeps the calendar on its side (the look before 3.10.0, `28px` squares).
- **Paged Reader**: The turn buttons sit on the page: previous at the bottom left, next at the bottom right, beside the page number. The folio keeps the chapter, the strip and the count; `turnOn="folio"` puts the buttons back in it.
- **Page Strip**: A new look: one `32px` pill with a raised back button, five page numbers fading away from the current one and a next button filled in Primary. A spread shows as a pair ("08 09"), a marked page as a brand dot. `buttons={false}` keeps the numbers only. `maxTicks` no longer does anything.
- **Site Column**: No longer has a Library page of its own. It still installs with the Editorial page block, and its old address opens that block.

## 3.9.0

10 December 2026

### Updated

- **Paged Reader**: Calm like paper. A spread is one sheet with a rule down the middle, one page is a `720px` sheet, continuous runs straight on the ground. Sheets have no border and sit on a quiet ground (no brand tint or grain), the body is `13px` on `20px` with `36px` margins, and there is no running head unless `renderHead` gives one. The folio sits on the ground: the chapter, the Page Strip between two small arrows, the count. It fills any box, a whole window or App Shell's panel.
- **Paged Reader**: `flow` takes a read written once and cuts it into pages that fit, as a book does; it cuts again when the window, the text size or the view changes. Each page is named by its first heading, and `onFlowPages` gives the pages and the outline (each heading with the page it starts on). `spreadStart` sets where page 1 sits in a spread: alone on the right, as in a book, or on the left so the read opens on a full spread (the default with `flow`). In the grid, flow pages show as real small pages. `folio="toolbar"` turns the folio into one Toolbar floating at the foot, with the app's controls before and after the arrows, strip and count. `focus` leaves only the pages and a line of progress; the toolbar comes back for a moment when the pointer moves, on a tap or a key.
- **Paged Reader Options**: An icon button, like the grid button beside it. Both take `inToolbar` to sit in the toolbar folio.
- **Page Strip** and **Page Grid**: `spreadStart`, to pair pages as Paged Reader does.

### New

- **Full ink icons**: Inside `.icons-ink`, icons show every part at full ink, still as lines.
- **Sheet**: `floating` sets a left or right sheet `16px` in from the window's edges, rounded all round.
- **Separator**: `look="dotted"` draws a row of dots instead of the line.
- **Reader**: The parts around and inside a long read. `ReaderFrame` is the bare box the read fills, with no bars; `ReaderOpener` starts a chapter with a cover band in the brand, a mark over its edge, the title, a meta row and tags; `ReaderSection` sets muted body text with key words in ink; `ReaderTable` puts terms beside their details with no frame; `ReaderNext` ends with actions and what comes next; `ReaderSearch` is the contents and the search in one panel that opens just above the toolbar, the field at its foot: the sections with the page each starts on, filtered as you type, with an optional `head` for scopes. The toolbar stays clear and in use while it is open.
- **Halftone Field**: Hands its drawing context back when it leaves the page, so a screen that mounts many fields no longer loses the oldest.
- **Long read** block: A chapter written once and cut into pages, with its opener and its end, one toolbar at the foot, search and contents on Cmd+K, and Focus.
- **Page Grid**: Page thumbnails are small sheets of paper with no border; the current page has a brand outline set `2px` off the sheet.

## 3.8.0

8 December 2026

### New

- **Tour**: A step can set its own `eyebrow` and `nextLabel`, so a first step can read Welcome with Show me around. `eyebrow: null` hides the line; the defaults stay as before.

## 3.7.2

8 December 2026

### Fixed

- **App Shell**: Group rows in the sidebar take the hover highlight like every other row, and the whole sidebar tree scrolls as one list.

## 3.7.1

8 December 2026

### Updated

- **Nav Item, Tabs**: The row or tab under the hover highlight lifts its text, count and icons to the text colour over `150ms`.

## 3.7.0

8 December 2026

### New

- **Foundations**: Type is now five pages, Faces, Text, Headings, Figures and Code, in their own Type group. The old Type address opens Text.

### Updated

- **Foundations**: Every page is a set of specimen lists in one centred `768px` column: the specimen on the left, its prop, class and size on the right, click a chip to copy it. Every page ends with its rules.
- **Install guide**: Requirements, commands, notes, brand and agent files as specimen lists. The package manager switch sits on the Commands label.
- **Curves and timings**: The curves and the five durations are listed under the stage, with their classes.

### Fixed

- **Foundations**: Type and Size showed wrong values (`NaN`, `14/20`) after the fonts moved into their own theme block.

## 3.6.0

8 December 2026

### New

- **Tour**: A guided walk through a screen, one step at a time. Each step is a `320px` card pointing at a part of the screen, with the scrim over the rest and a cut-out ring round the part. A step with no target sits in the middle. Esc skips, the arrows go back and next, and below `768px` the card docks to the bottom. Every label is a prop.
- **Icons**: `CircleHelpIcon`, a question mark in a circle, for Help.

## 3.5.0

8 December 2026

### New

- **Theme**: New roles for the colour profile: `--sunken` wells with `--on-sunken`, hover and press steps for Primary and filled controls, `--disabled` and `--disabled-foreground`, `--border-subtle`, and a tint and edge for each status colour and for cobalt (`--success-subtle`, `--destructive-border` and so on). Button, Badge and Tabs use them.

### Updated

- **Theme**: Transparent controls hover at 6% in Day and 11% in Night, the Night panel is `#111111` and the dialog backdrop is deeper (40% Day, 60% Night).

## 3.4.0

8 December 2026

### Updated

- **Glass Mark**: Now drawn in about 3,200 dots, one grey per pill. The pointer pushes them and they spring home; a press throws them out and they gather back into the mark. Same props as before.
- **Theme**: A new colour profile. The greys are neutral, and fills, hovers and borders are see-through black in Day and white in Night, so they sit cleanly on any surface. Night text goes up to `#efefef`, and in Night App Shell's panel sits on a near-black frame (`#050505`). Red, green and amber are redrawn, each at 4.5:1 or more as text.

## 3.3.0

8 December 2026

### New

- **Installer**: `npx antonio-ui check` (installer 0.3.0) reads an app against António's rules and lists each break with its file, line, rule and fix. It exits with 1 when something breaks, and `--json` gives every finding to agents and scripts.

### Updated

- **Rules**: Rule 13, One page skeleton: one top row on every page, no title in the panel, one gutter, sections `40px` apart and reading text in one centred `600px` column. The checklist and the agent skill have it too.
- **App Shell**: `gutter="fluid"` pads the panel 5% of the window, from `24px` to `96px`.
- **Library**: Every piece page has a props table with each prop's type, default and use, in its `.md` copy too.

## 3.2.0

7 December 2026

### New

- **Editorial page**: A site block for a whole one-page site for a small business that takes orders by message, fed by one data object. Every section is exported on its own.
- **Media Slot**: A fixed-shape place for a picture, a film or a cutout (`square`, `4:5`, `4:3`, `16:9`), with a muted placeholder when empty.
- **Brand Sphere**: A still round mark in the brand colour at `20px`, `24px` or `32px`.
- **Peek Card**: A card in two halves, an intro and a panel that peeks in from the edge; stacks below `768px`.
- **Site Column**: The `440px` column for a small site, with parts breaking out to `680px` from `768px`.
- **Requirements**: Get started, the install guide, `/llms.txt` and the agent skill list what an app needs: Next.js 15 or newer with the App Router, React 19, Tailwind CSS 4, TypeScript with the `@/*` alias and Node 20.18 or newer.

### Updated

- **Installer**: `init` checks every requirement before it writes anything and lists all that are missing in one message. It adds Geist Mono beside Inter.
- **Theme**: `--font-sans` and `--font-mono` end in the system's own fonts, so text never falls back to a serif.
- **Text**: `tone="muted"` for the quiet half of a two-tone heading, and `italic` for one word.
- **Page Header**: `PageHeaderTitle` takes `wrap` to run to more lines instead of ending in an ellipsis.
- **Button Group**: `look="tray"` sets the buttons on one secondary fill, `4px` in and `4px` apart, `44px` tall on touch.
- **Activity Calendar**: In a narrow place the squares shrink below `cellSize`, so all seven days fit.
- **Rules**: Now 12, in one place at `/patterns/rules` (also as `.md`). Each pattern's prompt is a full spec with the data, the states and the checks.

### Fixed

- **Paged Reader**: On a phone the page dots never run under the arrows.
- **Today**: On a phone the foot no longer covers the unit dots.

## 3.1.0

6 December 2026

### New

- **Split Layout**: Two cards side by side that fill the app panel, `12px` apart, with an optional `44px` foot card. `ratio` sets the widths, and below a `1000px` panel they stack.
- **Activity Calendar**: Days of activity as a vertical calendar, with four levels plus empty and today ringed. `from` and `until` show a fixed span, `describe` gives each day a Tooltip and keyboard moves, and `onDaySelect` runs on click, Enter and Space.
- **Today**: An app block for a learner's first page on Split Layout, with an Activity Calendar, the lesson to pick up and the level in the foot.
- **Paged Reader**: A long read as numbered pages in the app panel, as a two-page `spread`, a `single` page or `continuous`, turned with the arrow keys, a swipe or the folio.
- **Page Grid**: The whole read as `3:4` thumbnails marking current, done and folded pages; `look="cover"` shows wide `16:9` covers instead.
- **Page Strip**: One tick per page, each a button that jumps to its page.
- **Corner Fold**: A dog-ear toggle on a page's top corner to keep its place.
- **Pulse**: A live assistant state indicator in seven states (`idle`, `listening`, `thinking`, `searching`, `speaking`, `done`, `error`) at any size. `pressable` makes it answer a press.
- **Screen Stage**: A real screen at true scale, as a square tile or a wide stage, with Day and Night images.
- **Portfolio home**: A site block for a personal front page with a bio, links and project tiles.
- **Project page**: A site block for a short case study.
- **Patterns**: 11 patterns in three groups (Screens, States, Flows), each a live screen with notes tied to the rules, the block to start from and a prompt for your agent.

### Updated

- **App Shell**: Grouped sidebar sections fold under their own row. `contentAlign="fill"` gives the page the whole panel, and `stripActions` puts a page's own actions in the top strip.
- **Truncate**: `TruncateLine` takes `cut` (`end`, `middle` to keep file extensions, `start` for paths). `TruncateText` truncates without a Tooltip.
- **File Upload, Attachment, Document Viewer**: Long file names are cut in the middle, so extensions stay visible.

### Fixed

- **Checkbox, Radio**: Checked invalid states keep the red border in Day as well as Night.
- **Sheet, Tooltip, Navigation Menu, Sidebar**: Shadows removed or switched to `--paper-shadow`, to match the other surfaces.
- **Dialog, Alert Dialog**: Fade only over the scrim, `150ms` in and `100ms` out, and reverse smoothly when reopened mid-close.
- **Popover, Tooltip, Select, Combobox, Hover Card, Context Menu**: Reverse smoothly when reopened mid-close instead of restarting.
- **Sheet, Toast**: Faster exits at `200ms`, with a new `--duration-leave` token.
- **Hover Card**: The same `300ms` open delay as Tooltip, with an instant handoff within `400ms`.

## 3.0.0

5 December 2026

### Breaking

- **Range Slider**: Removed. Use Slider with two values and `minGap`.
- **Separator with label**: Removed. Separator takes `label` and `align` itself.
- **Popup**: Renamed Inline Select. Imports move to `@/components/ui/inline-select`, and every part is now `InlineSelect*`.
- **Slide to Confirm**: No longer a piece. Use Hold to Confirm in apps.
- **Questionnaire**: Now a block (`npx antonio-ui add questionnaire`).
- **Drawer**: The bottom touch sheet only. `swipeDirection` is gone; use Sheet for the other sides.
- **App Shell**: The Rail look is gone, with `account`, `title`, `defaultSidebarOpen` and `sidebarContent`. Phone layouts are the menu button (default) and `dock`.
- **Icons**: `antonio-icons` installs the 105 icons the pieces and blocks use, down from 245.

### New

- **Installer**: `npx antonio-ui update` (installer 0.2.0) lists the pieces that changed since the app added them, says what changed, and updates the ones the app did not edit. `--check` checks without writing, `--yes` skips the question, and `--replace` keeps a backup first.
- **Prose**: Formatted text from Markdown on the `13px` reading step.
- **Inspector**: A record's properties in two columns, each value edited in place, in `28px` rows.
- **Swatch Picker**: Pick a tag colour from theme tokens only, with new `--swatch-1` to `--swatch-5`.
- **Notification Inbox**: A bell with an unread dot that opens notifications grouped by day.
- **Shortcut Sheet**: Every keyboard shortcut on one dialog that opens on `?`.
- **Chart**: `ChartArea` for area charts, stacked bars with `stackId`, and `ChartStrip`, a whole split into its parts on one bar.
- **Theme Toggle**: The Day and Night switch as a piece, the new theme growing as a circle from the button in `400ms`.
- **Density Strip**: A slim strip of daily bars over a list's dates, with a window you drag to narrow the rows.
- **Filter Bar**: `FilterQuery`, one field where filters are typed as `key:value` or picked from suggestions.
- **Number Field**: `scrub` with `label`, to drag the label and change the value.
- **Slider**: `minGap` keeps two thumbs a set distance apart.
- **Blocks**: Site hero, Billing and usage, Team and permissions, Onboarding checklist, Command palette, Reconciliation, Unsaved changes, Agent approval, and List, Detail, Settings and Overview starters.
- **App starter**: `npx antonio-ui add app-starter` brings App Shell, Page Header, the update check and the agent skill for a new app's first screen.
- **App Shell**: `onSearch` opens your own command palette, `floating` places a bar over the foot of the content, `foldBelow` and `gutter` set the fold and the padding, and `breadcrumb` puts the trail in the top strip.
- **Document Viewer**: `marks`, `activeMark` and `onMarkSelect` draw pressable boxes over a page.
- **Item**: `ItemGroup` with `variant="outline"` is a bordered row list.
- **Badge**: `tone="neutral"`, a quiet grey for a settled state.
- **Data Table**: `defaultHidden` lists columns hidden at first, and `meta: { truncate: true }` cuts long text to one line.
- **Patterns**: Composition rules, each with a check you can count, and heavy screens built before and after. Also at `/patterns.md` for agents.

### Updated

- **Icons**: Every icon redrawn as António's own, on the `16px` grid with a `1.4px` stroke, in two layers.
- **Empty**: `kind` and `size`, with a `tile` for the icon coloured by its kind.
- **Card**: `look="plain"` has no box (no border, fill or padding).
- **App Shell**: The sidebar starts folded when keeping it open would leave the content under `1000px`, and the panel pads `24px` up to `1680px`.
- **Page Header**: `look="toprow"` holds the page's own search and actions only; `size="display"` for a large title.
- **Item, Nav Item, Attachment**: Two shared row heights, `28px` and `32px` (the new `--size-row-lg`).
- **Scroll Progress**: The edge fade spares a sticky table head or totals row.
- **Installer**: `init` uses the app's own package manager, and an update never replaces a piece the app edited.
- **Agent skill**: Opens with a five-step checklist and the composition rules.
- **Old addresses**: Moved pages redirect, and the installer still accepts `range-slider`, `separator-with-label` and `popup`.

### Fixed

- **Alert**: A long action label no longer runs over the description.
- **App Shell**: No hydration warning at phone width when the sidebar starts folded.
- **Period Picker**: The label is centred and the trigger keeps its `176px` width.

## 2.0.0

4 December 2026

### Breaking

- **App Shell**: Strip has a new top bar and a section tree in the sidebar, `224px` wide (was `256px`), folded by default below `1280px`.
- **Progress**: `value` must be a number. Use Spinner when the end is unknown.

### New

- **Glass Mark**: The António mark as five lit glass pills that follow the pointer.
- **App Shell**: A top bar with breadcrumb and centred `⌘K` search, a section tree that folds to an icon rail, and `brand.menu` for actions on the logo.
- **Data Table**: `pinFirst`, `pinHead`, `focusColumns` and controlled row selection.
- **Scroll indicator**: A wave that swells with scroll speed across sidebars, tables and menus.

### Updated

- **Tooltip**: No beak, a `6px` trigger offset, and a `300ms` open delay with instant moves between neighbours.
- **Context Menu, Menu, Menubar**: Submenus open `4px` clear of their parent.

### Fixed

- **Data Table**: Rows that load after the first render, pinned totals alignment and resize performance.
- **Orb**: Recovers from a lost graphics context and falls back without WebGL.

## 1.0.0

3 December 2026

### New

- **Release 1.0.0**: First public release, under the MIT licence.
- **Document Viewer**: A document's pages under a pinned toolbar, with zoom from `50%` to `300%`, rotate and full screen.
- **Period Picker**: Step through months, quarters and years, or pick a custom range.
- **Halftone Field**: A slow drifting halftone texture in two theme colours.
- **Chart**: `ChartMatrix`, a dot matrix chart, and two more chart colours.
- **Table**: Totals rows and folding row groups, in Table and Data Table.
- **Agent skill**: `npx antonio-ui add skill`, plus `/skill.md` and `/llms-full.txt`.

### Updated

- **Accessibility**: Screen reader labels across pieces, steadier focus and stronger quiet text.

## 0.1.0

26 November to 2 December 2026

### New

- **Theme**: Day and Night, the type scale and `28px` controls, with `brand.css` for your own accent.
- **Pieces**: The core set across Inputs, Display, Actions, Feedback, Navigation and Layout.
- **Blocks**: Sign in, Settings, Table with filters, Dashboard header, Empty states, Right panels and site sections.
- **Installer**: `npx antonio-ui init` and `add`, with every piece in the registry at `/r/<name>.json`.

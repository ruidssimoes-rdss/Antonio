// Taste: the rules that set how a screen or a site page is composed, past
// how much it can carry. The screen rules (patterns.ts, 1 to 13) keep a
// screen from carrying too much; these keep it from looking assembled.
// Four parts: Assembly, for how the pieces become one screen (read it
// first, with the moods in moods.ts); Type and surface, for every screen (app and site); Sites,
// for a page inside Site Column; and Words and behaviour, for every screen:
// what it says and what it does when it is used. They carry on the screen rules' numbers,
// so a prompt or a review can cite any rule by one number.
//
// One source for the Rules page (/patterns/rules), its Markdown
// (/patterns/rules.md), /llms.txt and the agent skill (scripts/catalogue.mjs
// writes them into skills/antonio/SKILL.md between its marks, and the lint
// fails when the skill is out of date). Plain data and plain functions, so
// the catalogue script can import this file as it is.

type TastePart = "Assembly" | "Type and surface" | "Sites" | "Words and behaviour"

type TasteRule = {
  number: number
  part: TastePart
  title: string
  rule: string
  check: string
}

const tasteParts: { part: TastePart; line: string }[] = [
  {
    part: "Assembly",
    line: "For every screen. Good pieces side by side are not yet a good screen: these rules are about the whole, and it is judged by looking at it, not by reading its code. When one of them and a limit pull apart, the whole wins.",
  },
  {
    part: "Type and surface",
    line: "For every screen, in an app or on a site. The pieces hold the sizes, colours and surfaces; these rules keep a screen from overriding them.",
  },
  {
    part: "Sites",
    line: "For a page inside Site Column: a small site of one or a few pages. The Editorial page block is built on every one of them.",
  },
  {
    part: "Words and behaviour",
    line: "For every screen, in an app or on a site: what it says, and what it does when someone uses it.",
  },
]

const tasteRules: TasteRule[] = [
  {
    number: 39,
    part: "Assembly",
    title: "Something leads",
    rule: "Every screen has one thing seen first, and it is what the person came for. Give it about twice the room or the size of anything else: a scene at the hero size, a title at the display size, the next item four times as large as the rest. When nothing leads the screen is correct and empty at the same time. When the loudest thing is a button or a status, the wrong thing leads. What leads makes room for the work: if it pushes what people came to do or to choose from out of the first window, it is too large. A line that leads carries a fact that changes, such as \"3 things left to do\". One that would be true every day is a tagline, and it goes. When the line has two halves, the one that changes or needs someone is in ink and the one they already know is muted: Ana comes at 11:00, then in ink, 1 bike short.",
    check: "Blur the screen: one shape stands out at every size, and it is not a button, a badge or the menu. At 1440 by 900 every choice or task the page is for is at least named in the first window, and the leading line would read differently next week.",
  },
  {
    number: 40,
    part: "Assembly",
    title: "Look before you show it",
    rule: "A screen is finished when it has been looked at, not when it builds. Draw it at 320, 390, 820, 1440 and 1920 pixels, in Day and Night (`npx antonio-ui look <address>`), open the picture, answer its eleven questions in words, fix what you see and draw it again. A person never has to send a picture of what is wrong: whatever they would point at was there to be seen first.",
    check: "The last picture was drawn after the last change, and all eleven answers are yes.",
  },
  {
    number: 41,
    part: "Assembly",
    title: "One thing only this product has",
    rule: "Cover the name and the screen still says whose it is. That comes from the subject: the paper of an exam, the tide at a surf school, the pages of a book, drawn or photographed, holding real data. It does not come from a colour, a gradient or an icon in a circle, and good pictures in a grid are not enough either: swap the bikes for plants, and if the layout still fits, the idea is missing. Find it in how the real thing is kept, used or counted, and let that be the layout: bikes stand along a wall, so a bike that is out is a gap in the rack, with its return time in the empty place. Look first through what the product already owns: the best picture is often in there as a thumbnail. One picture leads one page: the same scene on the next page says nothing new.",
    check: "With the logo covered, someone names the subject from the first window. Swap the subject for another trade: the layout no longer makes sense.",
  },
  {
    number: 42,
    part: "Assembly",
    title: "The picture is the page",
    rule: "A picture that leads runs to the edges of the window and the screen happens on it: the title, the next step and the navigation lie on the picture itself, clear of its subject. It is never a banner in a rounded box with the page starting under it, and no other photograph lies on it (rule 52). A smaller picture in a set stands free, with no frame and no box to hold it with its words: its name and one muted line are under it, and one short fact, such as a level, may lie on it as a frosted pill. Where words lie on a picture, a shade of the picture's own dark comes up behind them, never grey or black, and the words are in the light ink for pictures (`text-on-scrim`) by Day and Night. On a phone the picture runs under the clock to the top edge, with clear glass buttons on it and no bar (Glass Top).",
    check: "What leads touches the edges of the window. 0 frames round a picture, 1 pill on one at most, 0 words over the thing it shows, and every word on it still reads at the lightest spot behind it.",
  },
  {
    number: 43,
    part: "Assembly",
    title: "Loud, normal, quiet",
    rule: "A screen speaks at three volumes: one loud thing, a few at normal, the rest quiet. Equal boxes in a grid are one volume, however good each box is. Make the first one larger, let a later group be one row that runs off the edge, turn the last into plain lines.",
    check: "6 or more boxes of one size never fill the first window with nothing larger beside them.",
  },
  {
    number: 44,
    part: "Assembly",
    title: "Every size is designed",
    rule: "A phone, a tablet, a laptop and a large screen are four layouts of one idea. A narrow column in the middle of a wide window is a phone page left on a desk, unless it is a text to read or one task. What leads on a phone leads on a desktop too. From 1680 pixels the extra room goes to what leads. A button is drawn 32 to 36 pixels tall on all of them: under a finger it is the unseen area around it that is 44, never the button. Only the pieces of a floating bar are drawn 44.",
    check: "At 1440 and 1920 pixels no empty area is larger than what leads; at 320 pixels the next step is in view above any bar. Outside a floating bar, 0 buttons with words are drawn taller than 36 pixels.",
  },
  {
    number: 45,
    part: "Assembly",
    title: "Say the shared fact once",
    rule: "When rows or cards share a fact, the fact becomes the head of their group and leaves the rows: \"Waiting for a day, 2\", not a badge on each. The usual case says nothing. A status appears when it is news, a bar when there is progress, a count when it is not zero.",
    check: "0 words repeated down a column or across cards; 0 empty bars; 0 statuses for the usual case.",
  },
  {
    number: 46,
    part: "Assembly",
    title: "The next step is in sight",
    rule: "One filled button says what to do now, by name: \"Continue exam 1\", not \"Open\". It sits with what it acts on, in the first window at every size, and it changes as the person gets further. When several things are equally next, such as four boats due at once, the first in time gets the filled button and each other one opens from its own place.",
    check: "Someone who has never seen the screen says what to do next without scrolling, at every size.",
  },
  {
    number: 47,
    part: "Assembly",
    title: "Pages are family",
    rule: "Open two pages of a product one after another: the first line, the left edge, the title's size and the width of the page stay where they were, and only the idea changes. Parts on one page share their edges, their gaps and their corners.",
    check: "Two pages laid over each other share the left edge, the title's place and the page's width.",
  },
  {
    number: 49,
    part: "Assembly",
    title: "Made now, not only tidy",
    rule: "Crisp is lines and spacing. Modern is light, material and depth, and a tidy screen without them looks years old. Use a real photograph or a rich painting, close up, with one direction of light and a dark side. Never a drawing of flat shapes, clip art, a cartoon, a patterned sky or an icon made large: when no good picture exists, find or make one before building, and note its licence. For one place or one object, look for a photograph from above or straight on with quiet areas in it: one good one can show every state, by lighting, dimming or marking parts of it. For several things, each with its own photograph, the page itself is plain (rule 52). Let the few controls float over it on glass with a fine lit edge (Glass Nav for the places, Glass Top on a phone, Clear Panel for a list or a form), and keep the rest of the furniture out. Glass is for a picture: on a plain page an icon button has no box and stands on the page's own edge, and a date or a name, which nobody presses, never looks like a button. A side list, a top row and a grid of boxes round the subject make any subject look like admin.",
    check: "0 flat drawings. One light and a real dark are in the first window. Count what is only furniture (bars, side lists, boxes, dividers): 2 at most in an app of one to five places.",
  },
  {
    number: 50,
    part: "Assembly",
    title: "The subject does the work",
    rule: "The best control is the thing itself. A room is a window of the building, a pot is its own photograph on a plain page, a stop is its place on the street: pressing it opens it where it stands, and its state is something you see happen to it, such as a light that comes on when someone moves in. A list beside it says the same in words, for reading in order, and pointing at one lights up the other. Motion shows what changed, takes under a second and never plays for its own sake: the part that changed moves, the rest holds still, and with reduced motion it simply is in its new state.",
    check: "Press the subject and it answers. Change something and the picture changes with it. 0 pictures that would look the same with no data.",
  },
  {
    number: 51,
    part: "Assembly",
    title: "Rows are held together",
    rule: "A list is never loose lines of text with space between them. Its rows share their columns: what the row is known by, its name over its facts, and on the right its time or money, each on one line down the list. A hairline parts the rows. When the list has groups, each group is a block with its heading on its own rows (Item Group `block` with Item Group Head), closer inside than between, and the last row ends inside the panel. A block of rows is a group, not a box in a box (rule 4).",
    check: "Follow each column down: one edge. Between two rows there is a line, and round each group a block or a rule. The last row is whole.",
  },
  {
    number: 52,
    part: "Assembly",
    title: "Never a photograph on a photograph",
    rule: "A screen has one of two things. Either one photograph is the page, and only words, lines and glass lie on it. Or there are several photographs, and each stands whole, in its own light, on a plain page. Never both: a picture laid on a picture looks pasted on, cut out or framed, however good the two are. Do not cut a thing out of its photograph to put it somewhere else, since its own light and ground are what make it look real. With many things to show, those that matter now are large and the rest are small under them (Shelf). A photograph stays in full colour and full strength: never fade or grey one to say that something is away, finished or closed. That thing leaves the pictures and becomes a row in the list, with its reason and its button, so each thing is on the page once. A row's small picture lies on the page or on a panel, never straight on a scene. Photographs from many places read as stock: when the things belong side by side, photograph or render them as one scene, in one light and on one ground.",
    check: "0 photographs with another photograph behind them, 0 things cut out of their own picture, 0 photographs faded or turned grey, and nothing shown both as a picture and as a row.",
  },
  {
    number: 14,
    part: "Type and surface",
    title: "Pass content, not styling",
    rule: "A piece carries its own sizes, colours, spacing, surfaces and motion. The screen hands it words, data and props, and spends its effort on what is unique to it: the words, the order, what is left out. Classes on a piece only place it: its width, its place in a grid, its distance from a neighbour.",
    check: "0 type, colour, border, shadow, radius or padding classes on an António piece; layout classes only.",
  },
  {
    number: 15,
    part: "Type and surface",
    title: "Every size is a step on the ladder",
    rule: "One type ladder with four registers, set by the page's container. In an app: body 13px on 16px, section head 15px on 20px, page title 20px on 28px, figure 28px on 32px, what leads 32px on 36px (56px on 60px in a scene). Inside Site Column: body 15px on 24px, lead 20px on 28px, section head 24px on 32px, figure 32px on 40px, display 36px on 40px (30px on 36px on a phone). Inside Reading Column: body 17px on 28px, lead 20px on 32px, section head 24px on 32px, title 44px on 52px (32px on 40px on a phone). Inside Focused Column: an app's sizes, with help text on a 20px line. Reach a step through its piece (Text and its `reading` and `figure` variants, Page Header's sizes, Card's section title, Stat Card), never through a size class. Display type and figures are set at 400, labels and heads at 500. Nothing is bold. On a picture, display type is set at 500 and tight, since thin strokes are lost on it.",
    check: "0 font sizes off the ladder, 0 weights other than 400 and 500, 0 display lines or figures at 500 unless they lie on a picture.",
  },
  {
    number: 16,
    part: "Type and surface",
    title: "Ink first, muted on purpose",
    rule: "Text is in the text colour by default. Muted is asked for (`variant=\"muted\"`, or `tone=\"muted\"` inline) and kept for metadata: dates, counts, captions, help text, and the quiet half of a two-tone heading. A screen that reads grey has lost its order. Hierarchy comes from size, weight and position, not from greying lines out.",
    check: "Every muted line is metadata or the quiet half of a heading; 0 paragraphs, labels or figures in muted.",
  },
  {
    number: 17,
    part: "Type and surface",
    title: "One signal per box",
    rule: "A surface shows it is a surface one way: a fill, an edge or a shadow, never two. By Day a card is white with one hairline; by Night it is one step lighter than the page, with no edge. Hover and selected are fills on what is already there. A chosen tile is a state, not a new box around it. A coloured stripe down one side of a box is a second signal: say it with words, or an Alert. Glass over a picture is the one exception: its fill, its lit edge and its shadow are one material, and they come with the piece.",
    check: "0 boxes with two of fill, edge and shadow; 0 borders or shadows added by hand to a piece.",
  },
  {
    number: 18,
    part: "Type and surface",
    title: "One display per page",
    rule: "The largest type on a page appears once. On a site, display belongs to the hero, or to the first section of a page with no hero (`EditorialLead`); every other section heads at the section size. In an app one thing may be display: what leads the page (rule 39), a sentence, a title or the figure in its scene. The top row stays small, and every other figure is data.",
    check: "1 display line per page at most, on a site and in an app; 0 section heads above the section step.",
  },
  {
    number: 19,
    part: "Type and surface",
    title: "Space by relationship",
    rule: "Gaps come from intervals named by job, never by eye: tight (a label to its value), near (items of one group), block (a heading to its content), part (the parts of a section), section (one section to the next). In an app they are 4px, 8px, 16px, 24px and 40px; on a site 8px, 16px, 24px, 40px and 128px; in reading 8px, 12px, 20px, 40px and 64px; in a form 4px, 12px, 20px, 32px and 48px. Write them as `gap-(--space-part)`, so a register changes them all at once.",
    check: "Every gap is one of the five intervals, and things that belong together always sit closer than things that do not.",
  },
  {
    number: 20,
    part: "Sites",
    title: "One narrow column",
    rule: "A small site reads in one Site Column: 440px of content in the middle of the window, 24px each side on a phone, growing to 495px from 1680px. Words never run wider. A picture, a gallery or a tile may break out to 680px from 768px (`md:-mx-30`), and only the hero's picture runs full bleed. No grid of twelve columns, no sidebar.",
    check: "0 lines of text wider than 440px; every breakout is 680px and holds pictures or tiles only.",
  },
  {
    number: 21,
    part: "Sites",
    title: "A two-tone heading on every section",
    rule: "Each section opens with one sentence at the section size: the claim in the text colour, the rest muted at the same size. The claim says what the section is, the rest says why it matters. It sits 24px above the section's content. When the claim will not fit on one line, the section is doing two jobs.",
    check: "Every section starts with a two-tone heading at the section step, 24px above its content; every claim fits one line at 440px.",
  },
  {
    number: 22,
    part: "Sites",
    title: "One steady beat",
    rule: "Sections sit 128px apart, the same gap all the way down the page (`--space-section` on a site). Space does the separating: no rules between sections, no tinted bands, no backgrounds that alternate.",
    check: "Every gap between sections is 128px; 0 dividers and 0 background bands between them.",
  },
  {
    number: 23,
    part: "Sites",
    title: "A compact hero",
    rule: "The hero is a picture, the display heading, one line and two buttons: the one action and a second way in. Nothing sits under the buttons but opening hours or a line to call. The hero does not fill the screen: at 1440px by 720px, and on a phone, its line and buttons are in view without scrolling.",
    check: "The heading holds 3 lines at most at 440px; the buttons are in view at 1440px by 720px and at 390px; 0 reassurance lines.",
  },
  {
    number: 24,
    part: "Sites",
    title: "One accent word, no italics",
    rule: "The brand colour lands on one word of the hero heading (Text `accent`) and on no other words. Headings are never italic, never in capitals, never filled with a gradient.",
    check: "1 accented word per page at most; 0 italic, capitalised or gradient headings.",
  },
  {
    number: 25,
    part: "Sites",
    title: "Pictures give the page its shape",
    rule: "A site is words and pictures in turn: a photo with its caption, a gallery two up, a tile with its words inside. Every picture is a Media Slot at a fixed ratio. One with nothing in it yet shows the still halftone, never a grey box, a stock photo or an icon in a circle.",
    check: "2 sections of words alone in a row at most; 0 grey placeholders; every picture in a Media Slot.",
  },
  {
    number: 26,
    part: "Sites",
    title: "One action, the same words everywhere",
    rule: "A small site asks for one thing: to book, to order, to write. That action has one label, used word for word in the header, the hero and the closing tile. It is the filled button in the hero; the header carries it quieter.",
    check: "1 action label per site, the same in every place; 1 filled button in view at a time.",
  },
  {
    number: 27,
    part: "Sites",
    title: "Leave the template out",
    rule: "What makes a page look generated is furniture that says nothing about the business: a row of three features with an icon in a circle each, a gradient behind or inside the heading, a badge above the hero heading, a carousel of quotes, figures in coloured cards, emoji in place of icons, shadows to lift cards off the page. Say the thing itself, in the business's own words, with its own pictures.",
    check: "0 of the furniture named in this rule on the page.",
  },
  {
    number: 28,
    part: "Sites",
    title: "Show the thing on one card",
    rule: "An index of things (pieces, products, rooms, lessons) shows each one on one card: a hairline frame 4px round a well with a dashed edge and a soft top-lit fill, the thing itself inside at rest (a live piece, a photo, a screen), then its name in ink and one muted line under it. The cards sit 12px apart and share one pair of corners, 16px outside and 12px inside. Only the frame's line answers a hover; what is in the well wakes when touched.",
    check: "Every card in an index has the frame, the dashed well, the name and 1 muted line; 0 icons in a grey box standing in for the thing.",
  },
  {
    number: 29,
    part: "Words and behaviour",
    title: "Say it once, in plain words",
    rule: "Each fact shows once on a screen, in the words the people using it would use, with one name per thing on every screen. Cut any line they can act without: a sentence under a title that says the title again, a caption on something that speaks for itself. A line under a field stays when it prevents a mistake, such as password rules or a date format. Nothing people need sits only in a tooltip, since a finger never sees it. A picture and the list beside it may both show one state (rule 50): the picture says it with light or place, the list with words.",
    check: "0 facts written twice in one view; 1 name per thing; 0 lines that could go without anyone acting differently.",
  },
  {
    number: 30,
    part: "Words and behaviour",
    title: "A button says what it does",
    rule: "A button names its action and the thing it acts on: \"Save booking\", not \"Submit\". A window that asks a question answers it with the action: \"Delete lesson\", not \"Yes\". Write the buttons before the text around them: with the text covered, the title and the buttons alone should say what happens next. Then add back only what someone could still get wrong. Cancel, Close and Back are clear as they are.",
    check: "0 buttons that say only Submit, OK, Yes, No, Confirm, Proceed, Click here or Learn more.",
  },
  {
    number: 48,
    part: "Words and behaviour",
    title: "Say what will happen, exactly",
    rule: "Short never means less true. Before someone presses, the screen gives the facts that would change their mind: how much it touches (the 4 chosen or all 280), who gets to see or do what, when something ends and what is paid back or still owed, whether it can be brought back and until when. After, it says what is true now: sending, sent or delivered, and what was kept when something failed. Read what the button really does in the code before writing its words. A fact nobody can confirm is asked about, never made up.",
    check: "Read only the title and the buttons: the right thing is expected every time. 0 promises, dates or amounts the code does not keep.",
  },
  {
    number: 31,
    part: "Words and behaviour",
    title: "Nothing jumps",
    rule: "What is loading holds the shape of what is coming: one Skeleton at the real sizes, never a second one after it and never the empty state in between. Hover, focus and selection change a colour or a fill, never a size, and never move what is beside them.",
    check: "0 sizes, weights, paddings or borders that change on hover or focus; the page keeps its place when the content arrives.",
  },
  {
    number: 32,
    part: "Words and behaviour",
    title: "One window at a time",
    rule: "A Dialog, Sheet or Drawer never opens another. Use a step inside it, or a page. The one exception is an Alert Dialog, the short question that stops someone losing work.",
    check: "0 windows opened from a window, other than an Alert Dialog.",
  },
  {
    number: 33,
    part: "Words and behaviour",
    title: "A view can be shared",
    rule: "Tabs, filters, sorting and search that change what a page shows are kept in its address, so a refresh, the back button or a sent link opens the same view. A personal setting, such as playback speed, is not part of the address.",
    check: "Pick a tab and a filter, then refresh: the same view comes back.",
  },
  {
    number: 34,
    part: "Words and behaviour",
    title: "Colour never says it alone",
    rule: "Whatever a colour says, something else says too: a word, an icon, an underline or a shape. A red figure carries its sign, a changed word its underline, a chosen bar its value or its name. Printed in grey, the screen still makes sense.",
    check: "0 facts that go missing when the screen is seen in grey.",
  },
  {
    number: 35,
    part: "Words and behaviour",
    title: "Names, titles and errors are read whole",
    rule: "A page title, a section's title, an error and the name of the thing on screen wrap onto a second line; they never end in three dots. Only a preview may be cut: the row of a list that opens to the whole thing.",
    check: "0 page titles, section titles or errors cut short, with names two and a half times longer.",
  },
  {
    number: 36,
    part: "Words and behaviour",
    title: "Large text still fits",
    rule: "Text is sized in rem and grows with the size someone set in their browser. What stands side by side wraps when it no longer fits, and nothing runs off the screen. Every screen is tried with the browser's text at 24px, on a phone under a finger.",
    check: "At 390px wide with 24px text, the page never scrolls sideways and every button can be reached.",
  },
  {
    number: 37,
    part: "Words and behaviour",
    title: "Money adds up in front of you",
    rule: "Amounts are counted in cents and line up on the right, in figures of one width. A total stands under what it adds up, with the tax and the discount as rows of their own, and changes as someone types. The amount on the last button is the amount on the page.",
    check: "Add up the lines by hand: every total on the screen, the button and the printed page agree to the cent.",
  },
  {
    number: 38,
    part: "Words and behaviour",
    title: "A document is one thing, on paper and on a phone",
    rule: "An invoice, a receipt or a letter keeps one fixed page for printing and for its PDF, always on white, with the column names repeated and the pages counted when it runs on. A phone is given the same words laid out for a phone, never the page made small.",
    check: "Print it from a phone at Night: an A4 page on white, no row cut in two. Read it at 390px: no zooming.",
  },
]

// The steps before a site page, as the agent skill and /llms.txt give them.
const siteChecklist: string[] = [
  "Start from the Editorial page block (`npx antonio-ui add editorial-page`), or put its sections together at https://www.antonio-ui.com/blocks/editorial-page/compose, inside one Site Column (rule 20).",
  "Write every section's two-tone heading before anything else; a claim that will not fit one line is two sections (rule 21).",
  "Order the page: the hero, then words and pictures in turn, ending on the one action and the questions (rules 23, 25 and 26).",
  "Check it at 1440px by 720px and at 390px, in Day and Night, with the business's longest words (rule 12).",
]

// The taste rules as Markdown, one heading level under `depth`: the same
// words on /patterns/rules.md, /llms.txt and in the agent skill.
function tasteMarkdown(depth = 2) {
  const h = "#".repeat(depth)
  return tasteParts
    .map(({ part, line }) => {
      const list = tasteRules
        .filter((rule) => rule.part === part)
        .map(({ number, title, rule, check }) => `${h}# ${number}. ${title}\n\n${rule}\n\nCheck: ${check}`)
        .join("\n\n")
      const steps = part === "Sites" ? `\n\nBefore you build a site page:\n\n${siteChecklist.map((step, index) => `${index + 1}. ${step}`).join("\n")}` : ""
      return `${h} ${part}\n\n${line}${steps}\n\n${list}`
    })
    .join("\n\n")
}

export { siteChecklist, tasteMarkdown, tasteParts, tasteRules }
export type { TastePart, TasteRule }

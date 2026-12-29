// Moods: the ten kinds of screen a product is made of, each with what makes
// it whole. A rule says what is right on every screen; a mood says how one
// screen comes together: what leads, what the space does at each size, what
// stays quiet and what is left out. Pick one before anything is built. Two
// screens of the same mood look like family, and that is the point.
//
// One source for the Rules page, its Markdown, /llms.txt and the agent skill,
// as taste.ts is for the rules. Plain data, so scripts can import it.

type Mood = {
  name: string
  // When someone opens a screen of this mood.
  when: string
  // The one thing seen first, and how large.
  leads: string
  // How the screen is laid out with room, and on a phone.
  large: string
  phone: string
  // What stays quiet, and what a first try always has that has to go.
  quiet: string
  out: string
  // The block or piece to start from.
  start: string
}

const moods: Mood[] = [
  {
    name: "Today",
    when: "They open the app to see what is going on and what comes next.",
    leads: "The one fact the day turns on, shown on a real picture of this product's own place: the building with its rooms lit, the beach with the tide, the street with its stops.",
    large: "The picture fills the window. One glass panel floats at its side with what is due first, its button, and the day in order, each group in its own block (rule 51); the navigation floats on glass at the top. Where the work is too wide for a panel, the picture keeps the top and the days stand side by side under it.",
    phone: "The scene runs to the edges of the screen and the page is a sheet over its foot. One list in blocks, what is next first.",
    quiet: "Everything after today. A status shows only where someone has to act.",
    out: "A row of four figures, a greeting, a chart nobody asked a question of, a picture in a rounded box, a drawing of flat shapes.",
    start: "`starter-overview`, or a picture with Glass Nav",
  },
  {
    name: "Scene",
    when: "There is one thing to do here, and it is worth getting ready for: an exam, a call, a delivery.",
    leads: "A photograph of the moment itself, close up and well lit, with the real object on it, set in type and lines and never a second photograph: the exam paper, the ticket, the route.",
    large: "The picture runs to the edges of the window and holds the title and the one filled button. When there are up to six things to pick, each is a strip of the window with its own photograph: the open one is wide, the rest are narrow and named, and pressing one opens it. With more, they stand in columns under the picture, all named in the first window: someone may have come for the third one.",
    phone: "The strips lie across, the open one tall. The object keeps its size, the words come under it on the picture's own dark, and the button is in view.",
    quiet: "The other choices: names and one fact each, on hairlines.",
    out: "Three equal cards for three choices, a progress bar at zero, instructions above the button.",
    start: "Media Slot and Button in App Shell",
  },
  {
    name: "Shelf",
    when: "They choose one from many: chapters, books, rooms, products.",
    leads: "The next one, four times the size of the others, with its button beside its name.",
    large: "The lead takes two columns and two rows of the first group. Every group after it is one row that runs off the window's edge.",
    phone: "The lead runs edge to edge, then two in a row. Later groups scroll sideways.",
    quiet: "Name and one muted line under each picture. The filters sit at the title's end.",
    out: "A photograph behind the pictures, a frame round each one, a badge printed on it, \"Not started\" on everything not started.",
    start: "Media Slot, with Card Strip for the rows",
  },
  {
    name: "Desk",
    when: "They work through a list all day: students, invoices, bookings.",
    leads: "What the list has to say, as one sentence at the display size: how many there are, then in muted how many need them.",
    large: "The table at full width with rows of two lines and a face or a picture where there is one. Who needs something is the first group, with its reason in the group's head.",
    phone: "The number on the picture, the list with its faces as a sheet under it. The page's action is the round button in the bar.",
    quiet: "Every column but the first and the figure the job is about.",
    out: "A status on every row, a column that says the same all the way down, a page of eight rows over half an empty window.",
    start: "`starter-list`",
  },
  {
    name: "Record",
    when: "They open one of something: a student, a booking, a payout.",
    leads: "What is being decided or what happens next with it, as a figure or a sentence, beside the person or the thing itself.",
    large: "One sentence, then who it is with the facts, what is left to do, and the history, side by side. The work is in the first window. A scene stays on the page that lists the records: used again on each one it says nothing new and pushes the work down.",
    phone: "The figure on the picture, the lines, then the facts. The main button stays at the foot.",
    quiet: "Facts nobody changes. History folds to its last three.",
    out: "Tabs that hide the reason for coming, a grid of label and value boxes.",
    start: "`starter-detail`",
  },
  {
    name: "Task",
    when: "They came to finish one thing: a form, a setting, a payment.",
    leads: "The question, in plain words at the display size. Settings ask no question: people come for one row and find it by its section, so the section names lead and there is no line above them.",
    large: "Settings: the sections side by side, all in the first window. A form: one column of 440 to 600 pixels, set where the eye starts, with what the answer makes standing beside it and changing as they type.",
    phone: "One question fills the screen at a time when there are more than five. The button is pinned at the foot.",
    quiet: "Help sits under its field and says what happens, not what to type.",
    out: "A line at the top that is true every day, every setting in a card of its own, two buttons of the same weight, a form in a box in the middle of nothing.",
    start: "`starter-settings`, or Focused Column",
  },
  {
    name: "Paper",
    when: "The document is the thing: an invoice, a receipt, an exam, a contract.",
    leads: "The paper itself, white, with a soft shadow, on a quiet ground, and its one large figure or title.",
    large: "The paper at its true proportions, near the window's height. The controls stand beside it, never on it.",
    phone: "The same words laid out for the phone, with the figure first.",
    quiet: "Lines and labels on the paper are hairlines and muted words.",
    out: "A paper inside a card, a toolbar across its top, colour on the paper that is not the business's own.",
    start: "Invoice Paper or Document Viewer",
  },
  {
    name: "Sitting",
    when: "They stay for twenty minutes: an article, a lesson, a book.",
    leads: "The first line of the text, or its title over its own picture. Then nothing but the text.",
    large: "One column at the reading size with air on both sides. Pictures break out of it.",
    phone: "The text at 17 pixels with 24 at the sides. The frame leaves while they read and comes back when they stop.",
    quiet: "Progress, chapter and settings, until they are touched.",
    out: "A side list that stays open, cards for related reading in the middle of the text.",
    start: "Reading Column with Long Read or Reader",
  },
  {
    name: "Talk",
    when: "They write or speak with someone, or with an assistant.",
    leads: "The last thing said, and the field to answer in.",
    large: "The talk in one column of 600 to 680 pixels. What it is about, the booking or the page, stands open beside it.",
    phone: "The talk and the field, nothing else. What it is about is one line at the top that opens.",
    quiet: "Times, names said once for a run of messages, tools that ran.",
    out: "A picture beside every message, a box round every answer, chips of suggestions that never leave.",
    start: "Message and Chat Input in App Shell",
  },
  {
    name: "Welcome",
    when: "They see the product for the first time: a site's first page, a sign in, an empty app.",
    leads: "One object only this product could have, large, then a two-tone sentence at the display size and one button.",
    large: "The object and the sentence fill the first window together, and the top of what follows shows at its foot.",
    phone: "The same order. Sentence and button are in view without scrolling.",
    quiet: "Everything that explains.",
    out: "Three features in a row, a badge above the headline, a picture of the app that is a grey box.",
    start: "`editorial-page`, `sign-in` or Empty States",
  },
]

const moodSteps: string[] = [
  "Say who opens this screen and what they came for, in one line, and pick the mood that fits. A screen that needs two moods is two screens.",
  "Say what leads. Write it as one sentence without the name of a piece: \"the sea today, with everyone who goes in on its tide\". If the sentence is \"a sidebar with some cards\", stop and find the idea first.",
  "Look through what the product already owns (its pictures, its data, its papers, its people) before drawing anything new.",
  "Lay it out twice, once for a phone and once for 1440 pixels, then let 1920 use its extra room.",
  "Build it from the pieces, draw it, look at it, and fix what you see (rule 40).",
]

function moodsMarkdown(depth = 2) {
  const h = "#".repeat(depth)
  const list = moods
    .map(({ name, when, leads, large, phone, quiet, out, start }) => `${h}# ${name}\n\n${when}\n\n- Leads: ${leads}\n- With room: ${large}\n- On a phone: ${phone}\n- Quiet: ${quiet}\n- Leave out: ${out}\n- Start from: ${start}.`)
    .join("\n\n")
  return `${h} Moods\n\nA mood is how a whole screen comes together. Pick one before you build.\n\n${moodSteps.map((step, index) => `${index + 1}. ${step}`).join("\n")}\n\n${list}`
}

export { moods, moodsMarkdown, moodSteps }
export type { Mood }

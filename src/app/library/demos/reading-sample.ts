// The paged read in the Paged Reader, Page Grid, Page Strip and Corner Fold
// demos: Maré's instructor handbook, 20 pages in four chapters.

type HandbookPage = {
  id: string
  title: string
  group: string
  done?: boolean
  marked?: boolean
  // Paragraphs; a list of [term, detail] pairs shows as a table.
  body: string[]
  table?: [string, string][]
}

const handbook: HandbookPage[] = [
  {
    id: "welcome",
    title: "Welcome to Maré",
    group: "1 · Before the lesson",
    done: true,
    body: [
      "This handbook is for every instructor who teaches with Maré, from your first week on the sand to your tenth summer.",
      "Read it once from start to finish, then come back to the pages you need. Fold a corner on anything you want to find again.",
      "Each chapter follows a lesson day: before the lesson, in the water, keeping everyone safe, and after the lesson.",
    ],
  },
  {
    id: "your-day",
    title: "Your day",
    group: "1 · Before the lesson",
    done: true,
    body: [
      "Arrive 45 minutes before the first lesson. Check the board in the school hut for changes to groups, beaches and times.",
      "The morning lessons run from 09:00 to 11:00, the afternoon lessons from 15:00 to 17:00. Between them, rest, eat and dry off.",
    ],
    table: [
      ["08:15", "Arrive, check the board"],
      ["08:30", "Read the forecast, choose the spot"],
      ["08:45", "Boards and wetsuits ready"],
      ["09:00", "First group arrives"],
    ],
  },
  {
    id: "forecast",
    title: "Reading the forecast",
    group: "1 · Before the lesson",
    done: true,
    marked: true,
    body: [
      "Three numbers decide the day: the swell's height, its period, and the wind. A beginner group wants a small swell, a long period and an offshore or no wind.",
      "Under one metre with a period over ten seconds is a good beginner day. Over one and a half metres, take beginners to the sheltered end of the beach or move the lesson.",
      "Write your call on the board with the reason, so the next instructor can learn from it.",
    ],
  },
  {
    id: "choosing-spot",
    title: "Choosing the spot",
    group: "1 · Before the lesson",
    done: true,
    body: [
      "Pick a stretch of beach with a gentle slope, sand under foot and no rocks or rips within the lesson area.",
      "Mark the area with the two yellow flags. Nobody in your group surfs outside the flags.",
    ],
  },
  {
    id: "boards",
    title: "Boards and wetsuits",
    group: "1 · Before the lesson",
    done: true,
    body: [
      "Beginners ride the soft top boards, 8 or 9 feet. Match the board to the person's weight, not their confidence.",
      "Check every leash and its cord before the lesson. A worn cord is replaced, not trusted for one more day.",
      "Wetsuits hang by size in the hut. Count them out and count them back.",
    ],
  },
  {
    id: "meeting-group",
    title: "Meeting the group",
    group: "1 · Before the lesson",
    done: true,
    body: [
      "Learn every name before the warm up. Ask who has surfed before and who is nervous in the sea, and remember both.",
      "Check the booking for anything a student told us: an injury, a fear, a language. Plan the lesson around it.",
    ],
  },
  {
    id: "on-the-sand",
    title: "On the sand",
    group: "2 · In the water",
    done: true,
    body: [
      "Every lesson starts on the sand: the warm up, the parts of the board, how to carry it, and the pop up, ten times each.",
      "Draw the board in the sand and have each student lie on it. Check where their chest is. Too far back and the nose lifts; too far forward and it dives.",
    ],
  },
  {
    id: "pop-up",
    title: "The pop up",
    group: "2 · In the water",
    done: true,
    marked: true,
    body: [
      "Hands flat beside the chest, push up, bring the back foot to the tail, then the front foot between the hands. Look up, not down.",
      "Teach it in three counts and only join them once each count is clean.",
      "Start on the sand with the boards flat and the fins pushed into the sand so nothing slides. Let the group watch you once at full speed, then once slowly, saying each count out loud.",
      "Watch the back foot first. Most students bring it up too far forward, which leaves the weight on the nose; the board then dives as soon as it meets the water. A foot on the tail pad keeps the nose up.",
      "Then watch the eyes. A student who looks at their feet will fall towards them. Pick a point on the beach for each person and ask them to tell you what they see when they stand.",
      "Ten clean pop ups on the sand is enough. More than that and legs get tired before the water, which is where the pop up matters.",
    ],
    table: [
      ["One", "Hands beside the chest, push"],
      ["Two", "Back foot to the tail"],
      ["Three", "Front foot between the hands, look up"],
    ],
  },
  {
    id: "white-water",
    title: "Riding the white water",
    group: "2 · In the water",
    body: [
      "Stand in water to the waist. Hold the tail, turn the board to the beach, and push the student into the white water as it reaches you.",
      "Call the pop up as the board starts to glide, not before. Give one thing to fix after each wave, never three.",
      "Most students stand by their fifth wave. If someone has not by the tenth, go back to the sand for two minutes.",
      "Choose the wave, not the student. The first waves should be small and already broken, with white water at least knee deep; a wave that is still building will either stall or throw the board.",
      "Keep the group in a line beside you, never behind or in front, so you can see every face and every board. Count heads after each wave. If the line drifts down the beach with the current, walk everyone back up before the next set.",
      "Praise the part that went right before you name what to fix. A student who hears only the mistake stops trying the part that worked.",
      "When someone stands for the first time, let them ride it to the sand. The walk back is the best moment for a word of advice: they are listening, and the next wave is still a minute away.",
    ],
  },
  {
    id: "paddling",
    title: "Paddling out",
    group: "2 · In the water",
    body: [
      "Long strokes, one arm at a time, chest up. Paddle between the sets, not into them.",
      "When a wave comes, push the board's nose under or turn turtle, holding the rails and rolling under the board.",
    ],
  },
  {
    id: "green-wave",
    title: "Your first green wave",
    group: "2 · In the water",
    body: [
      "Only students who stand every time in the white water try green waves, and only on a small, clean day.",
      "Sit beside them out back. Choose the wave for them, turn them early, and call the paddle.",
    ],
  },
  {
    id: "turning",
    title: "Turning",
    group: "2 · In the water",
    body: [
      "Look where you want to go. The shoulders follow the eyes, the hips follow the shoulders, and the board follows the hips.",
      "Practise on the sand first: stand on the drawn board and turn the head, then the shoulders.",
    ],
  },
  {
    id: "safety-rules",
    title: "The safety rules",
    group: "3 · Safety",
    marked: true,
    body: [
      "One instructor for every eight students, never more. Count the group every five minutes, out loud.",
      "Nobody goes deeper than the waist without you beside them. Nobody surfs outside the flags.",
      "If you lose count, everyone comes out of the water and stands by their board until you have it.",
    ],
  },
  {
    id: "rips",
    title: "Rips",
    group: "3 · Safety",
    body: [
      "A rip is a channel of water running out to sea. Look for a darker, calmer strip between breaking waves, often with foam or sand moving out.",
      "A student caught in a rip lies on the board and paddles across it, parallel to the beach, never against it.",
    ],
  },
  {
    id: "first-aid",
    title: "First aid",
    group: "3 · Safety",
    body: [
      "The first aid kit lives in the red bag in the hut and goes to the beach with every lesson.",
      "Cuts from fins and reef are cleaned with fresh water and covered. Anything deeper than a scratch goes in the incident log.",
    ],
  },
  {
    id: "weather",
    title: "When the weather turns",
    group: "3 · Safety",
    body: [
      "Thunder means everyone out of the water at once, and off the beach until 30 minutes after the last thunder.",
      "Fog that hides the far flag ends the lesson. Count the group on the sand before anyone goes up to the hut.",
    ],
  },
  {
    id: "debrief",
    title: "The debrief",
    group: "4 · After the lesson",
    body: [
      "Five minutes on the sand at the end: one thing each student did well and one thing to try next time.",
      "Ask who wants to book again before they leave the beach. Most do, and most forget once they are home.",
    ],
  },
  {
    id: "notes",
    title: "Writing the notes",
    group: "4 · After the lesson",
    body: [
      "Write each student's note in the app the same day: where they are, what to work on, and anything the next instructor should know.",
      "Keep it short and about surfing. The student can read it.",
    ],
  },
  {
    id: "kit-back",
    title: "Kit back in the hut",
    group: "4 · After the lesson",
    body: [
      "Rinse every board and wetsuit with fresh water. Hang the wetsuits inside out, boards on the racks fin side up.",
      "Count everything back. A missing leash is a call to the student, not a loss.",
    ],
  },
  {
    id: "next-day",
    title: "Ready for tomorrow",
    group: "4 · After the lesson",
    body: [
      "Check tomorrow's bookings and forecast before you go. If the call is to move a lesson, tell the office before 18:00.",
      "Thank you for teaching with Maré. See you in the water.",
    ],
  },
]

export { handbook }
export type { HandbookPage }

// The click-through check: uses the screens the way a person does and looks
// at what happens, at 1440 and on a 390 phone. The other checks hold how a
// screen looks; this one holds what it does. CI runs it on every push and
// pull request. Run it against a server that is up:
//
//   npm run check:use -- 3290             every journey (port, default 3000)
//   npm run check:use -- 3290 messages    one screen's
//
// A journey is one thing a person comes to do, named for what must be true
// at the end of it. It finds things by the words on them, so it also fails
// when a button loses its name. A journey runs in a page of its own, waits
// for what it expects (up to 5s) and fails on any error the page throws.
import { chromium } from "playwright"

const args = process.argv.slice(2)
const port = args.find((arg) => /^\d+$/.test(arg)) ?? "3000"
const only = args.filter((arg) => !/^\d+$/.test(arg))
const base = `http://localhost:${port}`

const sizes = { desk: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } }

// What a journey can ask of the page. Each waits, then says what it saw.
async function until(what, test) {
  const end = Date.now() + 5000
  let saw
  do {
    saw = await test()
    if (saw === true) return
    await new Promise((resolve) => setTimeout(resolve, 50))
  } while (Date.now() < end)
  throw new Error(`${what}${saw ? `, saw "${saw}"` : ""}`)
}
const clean = (text) => text.replace(/\s+/g, " ").trim()
const says = (place, words) => until(`should say "${words}"`, async () => {
  const text = clean(await place.innerText())
  return text.includes(words) || text.slice(0, 240)
})
const lacks = (place, words) => until(`should no longer say "${words}"`, async () => !clean(await place.innerText()).includes(words))
const shown = (place, what) => until(`${what} should be on screen`, () => place.first().isVisible())
// Folded away and out of reach (inert) is gone too.
const gone = (place, what) => until(`${what} should be gone`, () => place.evaluateAll((all) => all.every((el) => !el.checkVisibility() || el.closest("[inert]") !== null)))
const focused = (place, what) => until(`focus should be on ${what}`, () => place.evaluate((el) => el === document.activeElement))

const button = (place, name) => place.getByRole("button", { name, exact: true }).filter({ visible: true })
const main = (page) => page.getByRole("main")
const review = (page) => page.locator("[data-slot=diff-review]")
const message = (page) => page.locator("[data-slot=inbox-open]")
const row = (page, name) => page.locator("[data-slot=inbox-list]").getByRole("button", { name })
const event = (page, name) => page.locator("[data-slot=schedule-event]").filter({ hasText: name, visible: true })
const day = (page, name) => page.getByRole("group", { name: "Days" }).filter({ visible: true }).getByRole("button", { name })

const oldWords = "Ten is possible in principle, provided that we bring a second instructor"
const newWords = "Ten is fine. We bring a second instructor"

// { screen, state, does, on, run }: on is where it runs, desk and phone
// unless it says.
const journeys = [
  {
    screen: "messages",
    does: "opening a message shows it",
    run: async (page) => {
      await row(page, /Duarte Pereira/).click()
      await says(message(page), "Paying for Tuesday")
      await shown(message(page).getByRole("textbox", { name: "Reply to Duarte Pereira" }), "The reply field")
    },
  },
  {
    screen: "messages",
    does: "Back on a phone returns to the list",
    on: ["phone"],
    run: async (page) => {
      await row(page, /Duarte Pereira/).click()
      await gone(row(page, /Leonor Santos/), "The list")
      await button(page, "Messages").click()
      await shown(row(page, /Leonor Santos/), "The list")
    },
  },
  {
    screen: "messages",
    does: "undoing a change brings the old words back",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await button(review(page), "Undo").click()
      await says(review(page), oldWords)
      await lacks(review(page), "fine. We")
      await says(review(page), "2 of 3")
    },
  },
  {
    screen: "messages",
    does: "keeping a change leaves only the new words",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await button(review(page), "Keep").click()
      await says(review(page), newWords)
      await lacks(review(page), "possible in principle")
    },
  },
  {
    screen: "messages",
    does: "clicking a change picks that one to answer",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await review(page).locator("[data-slot=diff-review-change]").nth(1).click()
      await says(review(page), "2 of 3")
      await button(review(page), "Undo").click()
      await says(review(page), "so the relevant parties will be Miguel and Ana")
      await shown(review(page).locator("del", { hasText: "possible in principle" }), "The first change, still open,")
    },
  },
  {
    screen: "messages",
    does: "the arrows walk the changes and come round again",
    on: ["desk"],
    run: async (page) => {
      await button(review(page), "Previous change").click()
      await says(review(page), "3 of 3")
      await button(review(page), "Next change").click()
      await says(review(page), "1 of 3")
    },
  },
  {
    screen: "messages",
    does: "Show changes starts the review again",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      for (let left = 3; left > 0; left--) await button(review(page), "Undo").click()
      await button(review(page), "Show changes").click()
      await says(review(page), "1 of 3")
      await shown(review(page).locator("ins", { hasText: "fine. We" }), "The first change")
    },
  },
  {
    screen: "messages",
    does: "Send sends the text as it was answered",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await button(review(page), "Undo").click()
      await button(review(page), "Keep").click()
      await button(review(page), "Keep").click()
      await focused(button(review(page), "Send"), "Send")
      await button(review(page), "Send").click()
      await gone(review(page), "The review")
      await says(message(page), oldWords)
      await says(message(page), "so you'll have Miguel and Ana")
      await says(message(page), "You can pay at the beach.")
    },
  },
  {
    screen: "messages",
    does: "Keep all and send sends every new word",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await button(review(page), "Keep all and send").click()
      await says(message(page), newWords)
      await lacks(message(page), "Kindly remit")
    },
  },
  {
    screen: "messages",
    does: "a reply typed by hand is sent",
    run: async (page) => {
      await row(page, /Leonor Santos/).click()
      const field = message(page).getByRole("textbox", { name: "Reply to Leonor Santos" })
      await field.fill("Saturday at 11:00 is yours.")
      await field.press("Enter")
      await gone(field, "The reply field")
      await says(message(page), "Saturday at 11:00 is yours.")
    },
  },
  {
    screen: "messages",
    state: "notifications",
    does: "answering a notification settles it in its row",
    run: async (page) => {
      const list = page.getByRole("dialog")
      await button(list, "Give to Vasco").click()
      await says(list, "Vasco has both lessons")
      await gone(button(list, "Give to Vasco"), "Its answers")
      await shown(button(list, "Send a new link"), "The other one's answer")
      await says(list, "1 unread")
      await focused(button(list, "Vasco has both lessons, Ana knows"), "the outcome")
    },
  },
  {
    screen: "messages",
    state: "notifications",
    does: "Mark all read leaves nothing unread and the answers in place",
    run: async (page) => {
      const list = page.getByRole("dialog")
      await button(list, "Mark all read").click()
      await lacks(list, "unread")
      await shown(button(list, "Give to Vasco"), "The answer still owed")
    },
  },
  {
    screen: "agent-approval",
    state: "waiting",
    does: "a short press refunds nothing",
    run: async (page) => {
      await button(page, "Hold to refund €90").click()
      await page.waitForTimeout(600)
      await shown(button(page, "Offer Saturday"), "The other way out")
    },
  },
  {
    screen: "agent-approval",
    state: "waiting",
    does: "holding refunds, and the row says so",
    run: async (page) => {
      await button(page, "Hold to refund €90").hover()
      await page.mouse.down()
      await gone(button(page, "Offer Saturday"), "The buttons")
      await page.mouse.up()
      await says(main(page), "€90 is on its way back")
    },
  },
  {
    screen: "agent-approval",
    state: "waiting",
    does: "Offer Saturday settles the row",
    run: async (page) => {
      await button(page, "Offer Saturday").click()
      await gone(button(page, "Hold to refund €90"), "The buttons")
      await says(main(page), "Offered Saturday at 11:00")
    },
  },
  {
    screen: "agent-approval",
    state: "waiting",
    does: "the steps fold and open",
    run: async (page) => {
      await button(page, "Worked for 2 minutes").click()
      await gone(page.getByText("8 said yes"), "The steps")
      await button(page, "Worked for 2 minutes").click()
      await shown(page.getByText("8 said yes"), "The steps")
    },
  },
  {
    screen: "week",
    does: "opening a moved lesson says where it was",
    on: ["desk"],
    run: async (page) => {
      await event(page, "Beginner group").and(page.locator("[data-state=new]")).click()
      const panel = page.getByRole("complementary", { name: "Beginner group" })
      await says(panel, "Thursday 10:00")
      await says(panel, "Friday 10:00")
      await button(panel, "Close Beginner group").click()
      await gone(panel, "The lesson")
    },
  },
  {
    screen: "week",
    does: "Day shows one day, and picking another shows that one",
    on: ["desk"],
    run: async (page) => {
      await shown(event(page, "Tomás Amaro"), "Monday's lesson")
      await page.getByRole("group", { name: "View" }).getByText("Day", { exact: true }).click()
      await gone(event(page, "Tomás Amaro"), "Monday's lesson")
      await day(page, /^Monday/).click()
      await shown(event(page, "Tomás Amaro"), "Monday's lesson")
    },
  },
  {
    screen: "week",
    does: "a phone shows one day, says which hold a change, and moves to it",
    on: ["phone"],
    run: async (page) => {
      await shown(event(page, "Sofia Nunes"), "Today's lesson")
      await day(page, /^Friday 4 December, changed$/).click()
      await shown(event(page, "Henrique Gomes"), "Friday's lesson")
      await gone(event(page, "Sofia Nunes"), "Today's lesson")
      await event(page, "Henrique Gomes").click()
      await says(page.getByRole("dialog"), "Friday")
    },
  },
  {
    screen: "week",
    does: "the next week has its own days, and back returns",
    run: async (page) => {
      await button(page, "Next week").click()
      await gone(event(page, "Sofia Nunes"), "This week's lesson")
      await button(page, "Previous week").click()
      await shown(event(page, "Sofia Nunes"), "This week's lesson")
    },
  },
  {
    screen: "starter-settings",
    does: "Enter saves a value, Escape puts the old one back",
    run: async (page) => {
      const field = page.getByRole("textbox", { name: "Contact email" })
      await button(page, "Contact email: ola@mare.example. Edit").click()
      await field.fill("surf@mare.example")
      await field.press("Enter")
      await shown(button(page, "Contact email: surf@mare.example. Edit"), "The new value")
      await button(page, "Contact email: surf@mare.example. Edit").click()
      await field.fill("nobody")
      await field.press("Escape")
      await shown(button(page, "Contact email: surf@mare.example. Edit"), "The saved value")
    },
  },
  {
    screen: "starter-settings",
    does: "a choice opens where it stands and keeps what was picked",
    run: async (page) => {
      const choice = page.getByRole("combobox", { name: "Hold lessons above" })
      await choice.click()
      await page.getByRole("option", { name: "25 km/h" }).click()
      await says(choice, "25 km/h")
      await gone(page.getByRole("option"), "The list")
    },
  },
  {
    screen: "starter-settings",
    does: "the name of a switch turns it",
    run: async (page) => {
      const toggle = page.getByRole("switch", { name: "Tell the instructors" })
      await page.getByText("Tell the instructors", { exact: true }).click()
      await until("the switch should be off", async () => (await toggle.getAttribute("aria-checked")) === "false")
    },
  },
  {
    screen: "starter-settings",
    does: "closing the school asks first, and no means no",
    run: async (page) => {
      await button(page, "Close Maré").click()
      const ask = page.getByRole("alertdialog", { name: "Close Maré?" })
      await says(ask, "This cannot be undone.")
      await button(ask, "Keep it open").click()
      await gone(ask, "The question")
      await shown(button(page, "Close Maré"), "The school")
    },
  },
  {
    screen: "chart",
    path: "/library/chart/preview",
    does: "the chart names its moment and its last value, inside its box",
    run: async (page) => {
      const chart = page.locator("[data-slot=chart]").filter({ hasText: "Ericeira opens" })
      await chart.scrollIntoViewIfNeeded()
      const box = await chart.boundingBox()
      for (const words of ["Ericeira opens", "38"]) {
        const word = chart.getByText(words, { exact: true }).first()
        await shown(word, words)
        const at = await word.boundingBox()
        if (at.x < box.x || at.x + at.width > box.x + box.width) throw new Error(`"${words}" runs out of the chart`)
      }
    },
  },
  {
    screen: "editorial-page",
    state: "wide",
    does: "the product's picture follows Day and Night",
    run: async (page) => {
      const loaded = (name) => until(`${name} should be the picture on show`, () =>
        page.locator(`img[src*="${name}"]`).evaluateAll((all) => all.some((img) => img.checkVisibility() && img.complete && img.naturalWidth > 0))
      )
      const screen = page.locator("[data-slot=screen-stage]").first()
      await screen.scrollIntoViewIfNeeded()
      await loaded("screen-day")
      // A bare preview takes its theme from the address, not from the site's button.
      await page.goto(page.url().replace("theme=light", "theme=dark"), { waitUntil: "networkidle" })
      await screen.scrollIntoViewIfNeeded()
      await loaded("screen-night")
    },
  },
]

for (const name of only) {
  if (!journeys.some(({ screen }) => screen === name)) {
    console.error(`check:use: no journey on "${name}"`)
    process.exit(1)
  }
}
try {
  await fetch(base, { method: "HEAD" })
} catch {
  console.error(`check:use: nothing answers at ${base}. Start the site first (npm run build, then npx next start -p ${port}), then run this again.`)
  process.exit(1)
}

const jobs = journeys.filter(({ screen }) => !only.length || only.includes(screen)).flatMap((journey) => (journey.on ?? ["desk", "phone"]).map((size) => ({ ...journey, size })))
const started = Date.now()
const browser = await chromium.launch()
const failed = []
let next = 0

async function worker() {
  while (next < jobs.length) {
    const { screen, state, path, does, size, run } = jobs[next++]
    const context = await browser.newContext({ viewport: sizes[size], hasTouch: size === "phone" })
    const page = await context.newPage()
    page.setDefaultTimeout(5000)
    const thrown = []
    page.on("pageerror", (error) => thrown.push(error.message))
    try {
      await page.goto(base + (path ?? `/blocks/${screen}/preview?theme=light${state ? `&state=${state}` : ""}`), { waitUntil: "networkidle", timeout: 60000 })
      await run(page)
      if (thrown.length) throw new Error(`the page threw: ${thrown[0]}`)
    } catch (error) {
      failed.push(`${screen}, ${size}: ${does}\n    ${error.message.split("\n")[0]}`)
    }
    await context.close()
  }
}
await Promise.all(Array.from({ length: 6 }, worker))
await browser.close()

const time = `${((Date.now() - started) / 1000).toFixed(1)}s`
if (failed.length) {
  console.error(`check:use: ${failed.length} of ${jobs.length} journeys fail (${time})\n  ${failed.join("\n  ")}`)
  process.exit(1)
}
console.log(`check:use: ${jobs.length} journeys, all as expected (${time})`)

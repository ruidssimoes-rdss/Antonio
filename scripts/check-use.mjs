// The click-through check: uses the screens the way a person does and looks
// at what happens, at 1440, on a 390 phone and, where it says so, on a tablet
// held upright (820) and on its side (1180). The other checks hold how a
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

const sizes = { desk: { width: 1440, height: 900 }, phone: { width: 390, height: 844 }, upright: { width: 820, height: 1180 }, side: { width: 1180, height: 820 } }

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
const change = (page, at) => review(page).locator("[data-slot=diff-review-change]").nth(at)
const message = (page) => page.locator("[data-slot=inbox-message]")
const list = (page) => page.locator("[data-slot=inbox-list]")
const row = (page, name) => page.locator("[data-slot=inbox-list]").getByRole("button", { name })
const event = (page, name) => page.locator("[data-slot=schedule-event]").filter({ hasText: name, visible: true })
const day = (page, name) => page.getByRole("group", { name: "Days" }).filter({ visible: true }).getByRole("button", { name })

const bar = (page) => page.locator("[data-slot=read-along-player]").filter({ visible: true })
const face = (page) => page.locator("[data-slot=read-along-start]")
const plays = (page, how = "playing") => until(`the voice should be ${how}`, async () => (await bar(page).last().getAttribute("data-status")) === how || (await bar(page).last().getAttribute("data-status")))
// The voice runs in real time and a sentence lasts a second or two, so where a
// journey asks which one is marked it plays at a tenth of the speed. The clips
// can be played from once the page is awake, so this waits for that as well.
const slowly = async (page) => {
  await page.locator("[data-clip]").first().waitFor()
  await page.evaluate(() => {
    const rate = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "playbackRate")
    Object.defineProperty(HTMLMediaElement.prototype, "playbackRate", { ...rate, set(value) { rate.set.call(this, value / 10) } })
  })
}
// The words under the mark, by where the mark is.
const marked = (page, id) => until(`${id} should be marked`, () => page.evaluate((id) => {
  const mark = document.querySelector("[data-slot=read-along-marks] > *")?.getBoundingClientRect()
  const el = document.getElementById(id)?.getBoundingClientRect()
  return !!mark && !!el && mark.bottom > el.top && mark.top < el.bottom
}, id))
const place = async (page) => {
  const [minutes, seconds] = (await bar(page).last().locator("span.tabular-nums, div.tabular-nums > span").first().innerText()).split(":")
  return Number(minutes) * 60 + Number(seconds)
}

const oldWords = "Ten is possible in principle, provided that we bring a second instructor"
const newWords = "Ten is fine. We bring a second instructor"

// { screen, state, does, on, run }: on is where it runs, desk and phone
// unless it says.
const bottomBar = (page) => page.locator("[data-slot=app-shell-dock]")
const grip = (page) => page.getByRole("button", { name: /^(Pull the page up|Let the page down)$/ }).filter({ visible: true })
const sheetTop = (page) => page.locator("[data-slot=app-shell-content]").first().evaluate((el) => el.getBoundingClientRect().top)
const inView = (page, place, what) => until(`${what} should be in view`, () => place.first().evaluate((el) => {
  const box = el.getBoundingClientRect()
  return box.width > 0 && box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight && (el.disabled || el.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)))
}))

const journeys = [
  {
    screen: "starter-list",
    does: "the bar is there with each page named, and Menu opens the rest",
    on: ["phone", "upright", "side"],
    run: async (page) => {
      for (const name of [/^Overview/, /^Bookings/, /^Calendar/, /^Messages/]) await inView(page, button(bottomBar(page), name), `${name} in the bar`)
      await until("the bar's buttons should be wide enough for a finger", () => bottomBar(page).getByRole("button").evaluateAll((all) => all.every((el) => el.offsetWidth >= 44 && el.offsetHeight >= 44)))
      await button(bottomBar(page), "Menu").click()
      await shown(page.getByRole("dialog").getByRole("button", { name: "Payouts" }), "Payouts in the menu")
    },
  },
  {
    screen: "starter-detail",
    does: "a record has Back at the top and its main button at the foot, in the bar's place",
    on: ["phone", "upright", "side"],
    run: async (page) => {
      await inView(page, page.getByRole("link", { name: "Back, Bookings" }).filter({ visible: true }), "Back")
      await inView(page, button(page, "Confirm booking"), "Confirm booking")
      await until("there should be one Confirm booking", async () => (await button(page, "Confirm booking").count()) === 1)
      await until("the bar should be gone", async () => (await bottomBar(page).filter({ visible: true }).count()) === 0)
    },
  },
  {
    screen: "starter-list",
    does: "a desktop has the whole list with its names, and no bar at the foot",
    on: ["desk"],
    run: async (page) => {
      await inView(page, page.locator("[data-slot=app-shell-sidebar]").getByRole("button", { name: "Payouts" }), "Payouts in the list")
      await until("the bar should not be there", async () => (await bottomBar(page).filter({ visible: true }).count()) === 0)
    },
  },
  {
    screen: "starter-overview",
    does: "New booking puts the person on the day, and Undo takes them off",
    on: ["phone", "desk"],
    run: async (page) => {
      const row = page.getByText("Rita Gomes", { exact: true }).filter({ visible: true })
      await button(page, "New booking").click()
      await button(page, /^Book Rita/).click()
      await shown(row, "Rita's row")
      await button(page, "Undo").click()
      await until("Rita should be gone", async () => (await row.count()) === 0)
    },
  },
  {
    screen: "week",
    does: "a lesson still to come moves to a free hour, and Undo moves it back",
    on: ["phone", "desk"],
    run: async (page) => {
      await button(page, /Matilde Teixeira/).click()
      await button(page, "Change the time").click()
      await button(page, "14:00").click()
      await button(page, "Move to 14:00").click()
      await shown(page.getByText("Matilde Teixeira is at 14:00").filter({ visible: true }), "where it went")
      await button(page, "Undo").click()
      await until("the note should be gone", async () => (await page.getByText("Matilde Teixeira is at 14:00").filter({ visible: true }).count()) === 0)
    },
  },
  {
    screen: "starter-detail",
    does: "Details opens beside the record and closes again",
    on: ["desk", "side"],
    run: async (page) => {
      const details = page.getByText("MR-2047", { exact: true }).filter({ visible: true })
      await until("Details should wait", async () => (await details.count()) === 0)
      await button(page, /^(Open Details|Show panel)$/).click()
      await shown(details, "Details")
      await button(page, "Close Details").click()
      await until("Details should be gone", async () => (await details.count()) === 0)
      await focused(button(page, /^(Open Details|Show panel)$/), "its button")
    },
  },
  {
    screen: "starter-overview",
    does: "a tap on the grip pulls the sheet over the sky, and the next one lets it down",
    on: ["phone"],
    run: async (page) => {
      const start = await sheetTop(page)
      await grip(page).click()
      await until("the sheet should stand higher", async () => (await sheetTop(page)) < start - 100)
      await grip(page).click()
      await until("the sheet should be back", async () => Math.abs((await sheetTop(page)) - start) < 2)
    },
  },
  {
    screen: "starter-overview",
    does: "the sheet follows a drag, down as well as up, and the arrow keys move it",
    on: ["phone"],
    run: async (page) => {
      const start = await sheetTop(page)
      const box = await grip(page).boundingBox()
      const x = box.x + box.width / 2
      const y = box.y + box.height / 2
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(x, y + 60, { steps: 4 })
      await until("the sheet should follow", async () => (await sheetTop(page)) > start + 40)
      await page.mouse.move(x, y + 240, { steps: 6 })
      await page.mouse.up()
      await until("the sheet should rest low", async () => (await sheetTop(page)) > start + 100)
      await grip(page).press("ArrowUp")
      await until("the sheet should be back", async () => Math.abs((await sheetTop(page)) - start) < 2)
    },
  },
  {
    screen: "starter-overview",
    does: "a booking opens over the list, or beside it with room, and Close returns",
    on: ["desk", "phone", "upright", "side"],
    run: async (page) => {
      await page.getByRole("button", { name: /Beatriz Carvalho/ }).filter({ visible: true }).first().click()
      const close = button(page, /^(Close|Back from) Beatriz Carvalho$/)
      await shown(close, "The way back")
      await close.click()
      await until("the booking should be gone", async () => (await close.count()) === 0)
      await shown(page.getByRole("button", { name: /Beatriz Carvalho/ }).filter({ visible: true }), "The list")
    },
  },
  {
    screen: "starter-overview",
    does: "the end of a phone page scrolls clear of the bar",
    on: ["phone"],
    run: async (page) => {
      await until("the last thing on the page should end over the bar", () => page.evaluate(() => {
        const all = [...document.querySelectorAll("main *")].filter((el) => el.scrollHeight > el.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(el).overflowY))
        all.forEach((el) => (el.scrollTop = el.scrollHeight))
        const content = document.querySelector("[data-slot=app-shell-content] > :last-child").getBoundingClientRect()
        const bar = document.querySelector("[data-slot=app-shell-dock]").getBoundingClientRect()
        return content.bottom <= bar.top || `${Math.round(content.bottom)} under ${Math.round(bar.top)}`
      }))
    },
  },
  {
    screen: "reconciliation",
    does: "the amount of every line is on screen",
    on: ["phone", "upright", "side"],
    run: async (page) => {
      await inView(page, page.getByText("€1,260.00", { exact: true }).filter({ visible: true }), "The first amount")
      await inView(page, main(page).getByText("€3,319.77", { exact: true }).filter({ visible: true }), "The invoice total")
      await inView(page, button(page, "Approve bill"), "Approve bill")
    },
  },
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
      await button(message(page), "Messages").click()
      await shown(row(page, /Leonor Santos/), "The list")
    },
  },
  {
    screen: "messages",
    does: "a prepared reply reads clean, and a change shows its old words once opened",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await says(review(page), newWords)
      await lacks(review(page), "possible in principle")
      await change(page, 0).click()
      await says(review(page), "possible in principle, provided that we")
      await says(review(page), "Says yes straight away")
      await change(page, 0).click()
      await lacks(review(page), "possible in principle")
    },
  },
  {
    screen: "messages",
    does: "undoing a change brings the old words back",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await change(page, 0).click()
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
      await change(page, 0).click()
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
      await change(page, 1).click()
      await says(review(page), "2 of 3")
      await button(review(page), "Undo").click()
      await says(review(page), "so the relevant parties will be Miguel and Ana")
      await says(review(page), newWords)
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
      await change(page, 0).click()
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
      await change(page, 0).click()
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
    does: "Send without answering sends the new words, and Undo takes it back",
    run: async (page) => {
      await row(page, /Francisco Almeida/).click()
      await button(review(page), "Send").click()
      await says(message(page), newWords)
      await lacks(message(page), "Kindly remit")
      await focused(button(message(page), "Undo"), "Undo")
      await button(message(page), "Undo").click()
      await shown(review(page), "The review")
    },
  },
  {
    screen: "messages",
    does: "Archive says so in the row and opens the next one",
    on: ["desk"],
    run: async (page) => {
      await button(message(page), "Archive").click()
      await says(list(page), "Francisco Almeida. Archived")
      await says(message(page), "Wetsuit for a tall person")
      await button(list(page), "Undo").click()
      await shown(row(page, /Francisco Almeida/), "The message")
      await says(message(page), "We are ten now, not eight")
    },
  },
  {
    screen: "messages",
    does: "Snooze asks until when, and the row says it",
    run: async (page) => {
      await row(page, /Duarte Pereira/).click()
      await button(message(page), "Snooze").click()
      await page.getByRole("menuitem", { name: "Tomorrow, 09:00" }).click()
      await says(list(page), "Duarte Pereira. Back tomorrow at 09:00")
      await button(list(page), "Undo").click()
      await shown(row(page, /Duarte Pereira/), "The message")
    },
  },
  {
    screen: "messages",
    does: "Archive on a phone comes back to the list, with focus on Undo",
    on: ["phone"],
    run: async (page) => {
      await row(page, /Duarte Pereira/).click()
      await button(message(page), "Archive").click()
      await says(list(page), "Duarte Pereira. Archived")
      await focused(button(list(page), "Undo"), "Undo")
    },
  },
  {
    screen: "messages",
    does: "the arrows over the message walk the inbox",
    run: async (page) => {
      await row(page, /Leonor Santos/).click()
      await says(message(page), "1 of 7")
      await button(message(page), "Next message").click()
      await says(message(page), "Paying for Tuesday")
      await says(message(page), "2 of 7")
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
    screen: "chapter",
    does: "play marks the sentence being said, and the arrow keys move the recording",
    run: async (page) => {
      const place = page.getByRole("slider", { name: "Place in the recording" })
      const from = Number(await place.inputValue())
      await place.press("ArrowRight")
      await until("The recording should move on", async () => Number(await place.inputValue()) === from + 1)
      await button(page, "Play").click()
      await shown(button(page, "Pause"), "Pause")
      await until("A sentence should be marked", () => page.locator("[data-slot=read-along-marks] > *").first().isVisible())
    },
  },
  {
    screen: "chapter",
    does: "the parts open from the row that says where you are",
    on: ["phone"],
    run: async (page) => {
      await gone(page.getByText("Rips and currents").filter({ visible: true }), "The next part")
      await page.getByRole("button", { name: /Where the peak breaks/ }).click()
      await shown(page.getByText("Rips and currents").filter({ visible: true }), "The next part")
    },
  },
  {
    screen: "chapter",
    does: "the main action comes back at the foot once the opener has scrolled away",
    on: ["phone"],
    run: async (page) => {
      const dock = page.locator("[data-slot=course-dock]")
      await gone(dock, "The foot")
      await page.getByText("Paddling out,").filter({ visible: true }).evaluate((el) => el.scrollIntoView())
      await shown(dock, "The foot")
    },
  },
  {
    screen: "read-along-lesson",
    does: "a lesson that is only read has no bar and nothing extra to press",
    run: async (page) => {
      await gone(bar(page), "The bar")
      await until("no sentence should take focus", async () => (await page.locator("[data-clip]").count()) === 0)
      const turn = page.locator("#tide-turn")
      await button(turn, "Show answer").click()
      await says(turn, "A maré está a subir.")
    },
  },
  {
    screen: "read-along-lesson",
    does: "the face starts the voice, and the page marks what it says",
    run: async (page) => {
      await face(page).click()
      await plays(page)
      await marked(page, "tide-1")
      await gone(face(page), "The face over the lesson")
      await button(bar(page), "Pause").click()
      await plays(page, "paused")
    },
  },
  {
    screen: "read-along-lesson",
    state: "reading",
    does: "a press on a sentence plays from there, in its part",
    run: async (page) => {
      await slowly(page)
      await page.locator("#tide-down").click({ position: { x: 20, y: 24 } })
      await plays(page)
      await marked(page, "tide-down")
      await page.locator("#waves-2").click()
      await marked(page, "waves-2")
      await says(bar(page), "Part 2")
    },
  },
  {
    screen: "read-along-lesson",
    state: "reading",
    does: "the keyboard plays, pauses, skips and plays from a sentence",
    on: ["desk"],
    run: async (page) => {
      await slowly(page)
      await page.keyboard.press("Space")
      await plays(page)
      await page.keyboard.press("Space")
      await plays(page, "paused")
      const before = await place(page)
      await page.keyboard.press("ArrowRight")
      await until("the voice should be 10 seconds on", async () => (await place(page)) === before + 10 || String(await place(page)))
      await page.keyboard.press("ArrowLeft")
      await until("the voice should be back", async () => (await place(page)) === before || String(await place(page)))
      await page.locator("#tide-note").focus()
      await page.keyboard.press("Enter")
      await plays(page)
      await marked(page, "tide-note")
    },
  },
  {
    screen: "read-along-lesson",
    state: "reading",
    does: "another teacher starts the same sentence again",
    on: ["desk"],
    run: async (page) => {
      await slowly(page)
      await button(bar(page), "Play").click()
      await plays(page)
      await bar(page).getByRole("button", { name: "Part 1, Marta" }).filter({ visible: true }).click()
      await page.getByRole("radio", { name: "Tomás" }).or(page.getByRole("button", { name: "Tomás" })).first().click()
      await shown(bar(page).getByRole("button", { name: "Part 1, Tomás" }).filter({ visible: true }), "The other name")
      await plays(page)
      await marked(page, "tide-up")
    },
  },
  {
    screen: "read-along-lesson",
    state: "turn",
    does: "Your turn counts, and Show answer moves the voice on",
    run: async (page) => {
      const turn = page.locator("#tide-turn")
      await says(turn, "Say it out loud")
      await button(turn, "Show answer").click()
      await says(turn, "The tide is rising.")
    },
  },
  {
    screen: "read-along-lesson",
    state: "reading",
    does: "scrolling away leaves the page alone, and Back to the voice returns",
    on: ["desk"],
    run: async (page) => {
      await button(bar(page), "Play").click()
      await plays(page)
      await page.mouse.move(700, 400)
      for (let turns = 0; turns < 4; turns++) {
        await page.mouse.wheel(0, 400)
        await page.waitForTimeout(50)
      }
      const back = button(page, "Back to the voice")
      await shown(back, "The way back")
      await back.click()
      await gone(back, "The way back")
      await until("the voice should be in view", () => page.evaluate(() => {
        const top = document.querySelector("[data-slot=read-along-marks] > *")?.getBoundingClientRect().top
        return top > 0 && top < innerHeight / 2
      }))
    },
  },
  {
    screen: "read-along-lesson",
    state: "reading",
    does: "Transcript shows the exact words, and the page comes back",
    run: async (page) => {
      await button(bar(page), "Transcript").click()
      await says(main(page), "Olá, I'm Marta.")
      await marked(page, "tide-up")
      await button(bar(page), "Transcript").click()
      await shown(page.locator("#tide-note"), "The lesson")
    },
  },
  {
    screen: "read-along-lesson",
    state: "reading",
    does: "Just listen clears the screen, plays, and closes where it was",
    run: async (page) => {
      await slowly(page)
      await button(bar(page), "Just listen").click()
      const view = page.getByRole("dialog")
      await shown(view.locator("[data-slot=narrator]"), "The Narrator")
      await button(view, "Play").click()
      await plays(page)
      await button(view, "Forward 10 seconds").click()
      await view.press("Escape")
      await gone(view, "The Narrator")
      await plays(page)
      await marked(page, "tide-ask")
    },
  },
  {
    screen: "read-along-lesson",
    state: "reading",
    does: "a part with no voice says so",
    run: async (page) => {
      await bar(page).getByRole("button", { name: /^Part 1/ }).filter({ visible: true }).click()
      await page.getByRole("button", { name: /Rips and currents/ }).click()
      await says(bar(page), "No voice for this part yet")
      await until("Play should be off", () => button(bar(page), "Play").isDisabled())
    },
  },
  {
    screen: "chapter-test",
    does: "a whole test, from Start to the score",
    run: async (page) => {
      const asked = (n) => page.getByRole("group", { name: `Question ${n} of 12` })
      const field = page.getByRole("textbox", { name: "Your message" })
      const seen = (n) => until(`question ${n} should stand over the pad`, () => page.evaluate((n) => {
        const box = document.querySelector(`[aria-label="Question ${n} of 12"]`)?.getBoundingClientRect()
        const top = document.querySelector("[data-slot=chat-test] header").getBoundingClientRect().bottom
        const pad = document.querySelector("[data-slot=chat-pad]").getBoundingClientRect().top
        return !!box && box.top >= top - 1 && box.bottom <= pad + 1
      }, n))
      await button(page, "Start").click()
      await seen(1)
      await button(asked(1), "No mar.").click()
      await seen(2)
      await button(asked(2), "Acordo às sete.").click()
      await seen(3)
      await button(asked(3), "Às oito e um quarto.").click()
      await seen(4)
      await button(asked(4), "Play the message").click()
      await says(asked(4), "1 left")
      await field.fill("a mare está a subir")
      await field.press("Enter")
      await seen(5)
      await button(asked(5), "vai").click()
      await seen(6)
      for (const word of ["O", "mar", "está", "calmo", "hoje"]) await button(page, word).click()
      await button(page, "Send").click()
      await seen(7)
      await button(page, "Saímos").click()
      await seen(8)
      await button(asked(8), "Clouds at night").click()
      await seen(9)
      await button(asked(9), "Verdadeiro").click()
      await seen(10)
      for (const word of ["the tide", "the wave", "the sand", "the board"]) await button(asked(10), word).click()
      await button(page, "Send").click()
      await seen(11)
      await button(page, "Skip").click()
      await seen(12)
      await field.fill("Vou à praia com o Miguel")
      await says(page.locator("[data-slot=chat-pad]"), "6 words")
      await button(page, "Send").click()
      await says(page.locator("[data-slot=chat-pad]"), "11 of 12 answered")
      await lacks(main(page).or(page.locator("[data-slot=chat-test]")).last(), "It should be")
      await button(page, "Question 11 of 12").click()
      await field.fill("Onde está a prancha")
      await button(page, "Send").click()
      await says(page.locator("[data-slot=chat-pad]"), "All answered")
      await button(page, "Hand in").click()
      await shown(page.getByText("10 of 11,").filter({ visible: true }).first(), "The score")
    },
  },
  {
    screen: "chapter-test",
    state: "hand-in",
    does: "an answer can be changed before it is handed in",
    run: async (page) => {
      await button(page, "Às três menos vinte.").click()
      await button(page, "Às duas e vinte.").click()
      await says(page.locator("[data-slot=chat-pad]"), "11 of 12 answered")
      await button(page, "Hand in").click()
      await shown(page.getByText("9 of 11,").filter({ visible: true }).first(), "The score")
    },
  },
  {
    screen: "chapter-test",
    state: "words",
    does: "the keyboard goes from one question to the next",
    on: ["desk"],
    run: async (page) => {
      const asked = (n) => page.getByRole("group", { name: `Question ${n} of 12` })
      await button(page, "O").press("Enter")
      await button(page, "Send").press("Enter")
      await focused(asked(7), "question 7")
      await button(page, "Saímos").press("Enter")
      await focused(asked(8), "question 8")
      await button(asked(8), "Clouds at night").press("Enter")
      await focused(asked(9), "question 9")
    },
  },
  {
    screen: "chapter-test",
    state: "half",
    does: "a missing accent costs half a point",
    run: async (page) => {
      await shown(page.getByText("8.5 of 11,").filter({ visible: true }).first(), "The score")
      await shown(page.getByText("Almost. Mind the accent:"), "The almost")
    },
  },
  {
    screen: "chapter-test",
    state: "practice",
    does: "each answer is marked as it is sent, and read out",
    run: async (page) => {
      const asked = (n) => page.getByRole("group", { name: `Question ${n} of 6` })
      const pad = page.locator("[data-slot=chat-pad]")
      const field = page.getByRole("textbox", { name: "Your message" })
      await button(asked(3), "praia").click()
      await says(asked(3).getByRole("status"), "Nós takes vamos")
      await shown(asked(3).getByRole("link", { name: "Read §3" }), "The link to the lesson")
      await focused(button(pad, "Next"), "Next")
      await button(pad, "Next").press("Enter")
      for (const word of ["O", "mar", "está", "calmo", "hoje"]) await button(pad, word).click()
      await button(pad, "Send").click()
      await says(asked(4).getByRole("status"), "Right")
      await says(pad, "5 of 6")
      await button(pad, "Saímos").click()
      await says(pad, "6 of 6")
      await field.fill("onde esta a prancha")
      await field.press("Enter")
      await says(asked(6).getByRole("status"), "Almost. Mind the accent:")
      await button(pad, "See the result").click()
      await shown(page.getByText("4 of 6,").filter({ visible: true }).first(), "The score")
    },
  },
  // A made-up touch keyboard: the visible part of the window gets shorter and
  // moves down, as Safari does it. A real one needs a device.
  ...[
    { where: "as the page itself", behind: 0 },
    { where: "laid over a longer page", behind: 6000, fixed: true },
    { where: "inside a longer page", behind: 6000, inside: true },
  ].map(({ where, behind, fixed, inside }) => ({
    screen: "chapter-test",
    state: "practice",
    does: `${where}, it makes room for a touch keyboard`,
    run: async (page) => {
      await page.evaluate(({ behind, fixed }) => {
        const chat = document.querySelector("[data-slot=chat-test]")
        if (fixed) Object.assign(chat.parentElement.style, { position: "fixed", inset: "0", zIndex: "50" })
        if (behind) {
          document.body.append(Object.assign(document.createElement("div"), { style: `height:${behind}px` }))
          window.scrollTo({ top: fixed ? 2400 : 40, behavior: "instant" })
        }
        const whole = window.innerHeight
        const now = { covered: 0, moved: 0 }
        // Safari counts the move in scrollY as well.
        const { get } = Object.getOwnPropertyDescriptor(window, "scrollY")
        Object.defineProperty(window, "scrollY", { configurable: true, get: () => get.call(window) + now.moved })
        Object.defineProperties(window.visualViewport, { height: { get: () => whole - now.covered }, offsetTop: { get: () => now.moved } })
        window.keyboard = (covered, moved) => {
          Object.assign(now, { covered, moved })
          for (const name of ["resize", "scroll"]) window.visualViewport.dispatchEvent(new Event(name))
        }
      }, { behind, fixed })
      const read = () => page.evaluate(() => {
        const view = window.visualViewport
        const at = (slot) => document.querySelector(slot).getBoundingClientRect()
        return { top: Math.round(at("[data-slot=chat-test]").top - view.offsetTop), gap: Math.round(view.height + view.offsetTop - at("[data-slot=chat-pad]").bottom), page: Math.round(window.scrollY - view.offsetTop) }
      })
      const start = await read()
      const tall = await page.evaluate(() => Math.round(window.innerHeight * 0.4))
      for (const [covered, moved] of [[tall, 0], [tall, Math.round(tall * 0.7)], [0, 0], [tall, Math.round(tall * 0.7)], [0, 0]]) {
        await page.evaluate(([covered, moved]) => window.keyboard(covered, moved), [covered, moved])
        const open = `with ${covered} covered and the view moved ${moved}`
        // Inside a longer page it keeps its place there: only its height changes.
        const want = inside ? start.top - moved : 0
        await until(`${open} the top should be at ${want}`, async () => Math.abs((await read()).top - want) <= 1)
        if (!inside) await until(`${open} the pad should stand on the keyboard`, async () => Math.abs((await read()).gap - start.gap) <= 1)
        await until(`${open} the page should not move`, async () => (await read()).page === start.page)
      }
    },
  })),
  {
    screen: "chapter-test",
    state: "practice",
    does: "on a tablet held sideways, the question stays in view over the keyboard",
    on: ["desk"],
    run: async (page) => {
      await page.setViewportSize({ width: 1180, height: 746 })
      const pad = page.locator("[data-slot=chat-pad]")
      await button(pad, "praia").or(button(page.getByRole("group", { name: "Question 3 of 6" }), "praia")).first().click()
      await button(pad, "Next").click()
      for (const word of ["O", "mar", "está", "calmo", "hoje"]) await button(pad, word).click()
      await button(pad, "Send").click()
      await button(pad, "Next").or(button(pad, "Saímos")).first().click()
      if (await button(pad, "Saímos").count()) await button(pad, "Saímos").click()
      if (await button(pad, "Next").count()) await button(pad, "Next").click()
      await page.getByRole("textbox", { name: "Your message" }).focus()
      await page.evaluate(() => {
        Object.defineProperty(window.visualViewport, "height", { get: () => 326 })
        window.visualViewport.dispatchEvent(new Event("resize"))
      })
      await until("the whole question should be between the top bar and the pad", () => page.evaluate(() => {
        const at = (slot) => document.querySelector(`[data-slot=chat-test] ${slot}`).getBoundingClientRect()
        const [bar, asked, foot] = [at("header"), at("[data-current]"), at("[data-slot=chat-pad]")].map((box) => ({ top: Math.round(box.top), bottom: Math.round(box.bottom) }))
        return (asked.top >= bar.bottom && asked.bottom <= foot.top && foot.bottom <= 326) || JSON.stringify({ bar, asked, foot })
      }))
      await shown(button(pad, "Skip").or(button(pad, "Send")), "The way on")
      await shown(button(pad, "ã"), "The letters")
    },
  },
  {
    screen: "chapter-test",
    state: "cover",
    does: "the way on and the facts are in view without scrolling",
    run: async (page) => {
      const height = await page.evaluate(() => window.innerHeight)
      const box = await page.getByText("Pass at 8").boundingBox()
      if (!box || box.y + box.height > height) throw new Error("the facts should be in the window")
      await button(page, "Start").click()
      await shown(page.getByRole("group", { name: "Question 1 of 12" }), "The first question")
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
    screen: "invoices",
    does: "an invoice is written with the keyboard, sent and part paid",
    run: async (page) => {
      await button(page, "New invoice").first().click()
      await page.locator("#invoice-to").fill("duna")
      await page.getByRole("option", { name: "Casa da Duna" }).click()
      const line = page.getByRole("group", { name: "Line 1", exact: true })
      await line.locator("[data-field=description]").fill("begin")
      await page.getByRole("option", { name: /Group lesson, beginner/ }).click()
      await focused(line.locator("[data-field=quantity]"), "the quantity")
      await line.locator("[data-field=quantity]").fill("3")
      await says(main(page), "€664.20")
      await button(page, "Send").first().click()
      await button(page, "Send €664.20").click()
      await says(main(page), "Left to pay, due 25 January 2027")
      await button(page, "Record payment").first().click()
      await page.locator("#payment-amount").fill("164,20")
      await page.keyboard.press("Enter")
      await says(main(page), "Part paid")
      await says(main(page), "€500.00")
    },
  },
  {
    screen: "invoices",
    state: "write",
    does: "a removed line comes back with Undo, and an unfinished one says what it needs",
    run: async (page) => {
      const line = (at) => page.getByRole("group", { name: `Line ${at}`, exact: true })
      await button(page, "Remove line 3").click()
      await gone(line(3), "Line 3")
      await button(page, "Undo").first().click()
      await shown(line(3), "Line 3")
      await line(2).locator("[data-field=description]").fill("")
      await page.keyboard.press("Escape")
      await button(page, "Send").first().click()
      await shown(page.getByText("Line 2 needs a description").filter({ visible: true }), "What is missing")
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

// The screens measured for fit, on a phone at 390, 360 and 320 wide and on a
// tablet at 820 and 1180.
const phoneScreens = ["messages", "agent-approval&state=waiting", "week", "starter-overview", "starter-list", "starter-detail", "starter-settings", "today", "reconciliation", "billing-usage", "team-permissions", "unsaved-changes", "empty-states", "onboarding-checklist", "invoices", "invoices&state=write", "invoices&state=send", "invoices&state=one", "invoices&state=payment", "invoice-page"].map((each) => {
  const [screen, state] = each.split("&")
  return `/blocks/${screen}/preview?theme=light${state ? `&${state}` : ""}`
})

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
    const context = await browser.newContext({ viewport: sizes[size], hasTouch: size !== "desk", isMobile: size !== "desk" })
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

// Nothing on a phone or a tablet may run off its side: the page never scrolls sideways,
// and no button, field or link that shows is cut by the edge of the window,
// unless it stands in something that scrolls that way. Then once more with the
// browser's text at 24px.
const fits = only.length ? [...new Set(jobs.map(({ screen, path, state }) => path ?? `/blocks/${screen}/preview?theme=light${state ? `&state=${state}` : ""}`))] : phoneScreens
const wide = [[390], [360], [320], [390, 24], [820], [1180]]
let fitted = 0
const looks = fits.flatMap((path) => wide.map(([width, text]) => ({ path, width, text })))
async function measure() {
  while (fitted < looks.length) {
    const { path, width, text } = looks[fitted++]
    const said = `${path}, ${width} wide${text ? `, ${text}px text` : ""}`
    const context = await browser.newContext({ viewport: { width, height: 844 }, hasTouch: true, isMobile: true })
    const page = await context.newPage()
    try {
      await page.goto(base + path, { waitUntil: "networkidle", timeout: 60000 })
      if (text) await page.addStyleTag({ content: `html { font-size: ${text}px !important; }` })
      const off = await page.evaluate((width) => {
        const scrolls = (el) => {
          for (let up = el.parentElement; up; up = up.parentElement) if (up.scrollWidth > up.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(up).overflowX)) return true
          return false
        }
        if (document.documentElement.scrollWidth > width + 1) return "the page scrolls sideways"
        for (const el of document.querySelectorAll("button, a[href], input, textarea, [role=button], [role=combobox]")) {
          const box = el.getBoundingClientRect()
          if (!box.width || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest("[inert]") || box.width < 2 || scrolls(el)) continue
          if (box.right > width + 1 || box.left < -1) return `"${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 40)}" ends at ${Math.round(box.right)}`
        }
        return ""
      }, width)
      if (off) failed.push(`${said}: ${off}`)
    } catch (error) {
      failed.push(`${said}: ${error.message.split("\n")[0]}`)
    }
    await context.close()
  }
}
await Promise.all(Array.from({ length: 6 }, measure))

// With the browser's text on Large (20) or Very large (24) the frame stays: a
// menu, its bar or its button shows at every width, also between the widths
// where the layout turns.
const framed = only.length ? [] : ["starter-list", "invoices", "settings"].flatMap((screen) => [20, 24].flatMap((text) => [900, 1100, 1280, 1440, 1600, 1920].map((width) => ({ screen, text, width }))))
let kept = 0
async function frame() {
  while (kept < framed.length) {
    const { screen, text, width } = framed[kept++]
    const context = await browser.newContext({ viewport: { width, height: 900 } })
    const page = await context.newPage()
    try {
      await page.goto(`${base}/blocks/${screen}/preview?theme=light`, { waitUntil: "networkidle", timeout: 60000 })
      await page.addStyleTag({ content: `html { font-size: ${text}px !important; }` })
      await page.waitForFunction(
        () => [...document.querySelectorAll("[data-slot=app-shell] nav a, [data-slot=app-shell] nav button, [data-slot=app-shell] button[aria-haspopup=dialog]")].some((el) => el.checkVisibility() && el.getBoundingClientRect().width > 0),
        null,
        { timeout: 3000 }
      )
    } catch {
      failed.push(`/blocks/${screen}, ${width} wide, ${text}px text: no menu shows`)
    }
    await context.close()
  }
}
await Promise.all(Array.from({ length: 6 }, frame))
await browser.close()

const time = `${((Date.now() - started) / 1000).toFixed(1)}s`
if (failed.length) {
  console.error(`check:use: ${failed.length} of ${jobs.length + looks.length + framed.length} fail (${time})\n  ${failed.join("\n  ")}`)
  process.exit(1)
}
console.log(`check:use: ${jobs.length} journeys and ${looks.length + framed.length} widths, all as expected (${time})`)

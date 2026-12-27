"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowLeftIcon, ChevronUpIcon, CloseIcon } from "@/components/icons"
import { Avatar } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { ChatQuestion, chatAnswered, chatPoints, chatTiles, judgeChat, type ChatItem, type ChatMark, type ChatMarker, type ChatQuestionLabels, type ChatValue } from "@/components/ui/chat-question"
import { IntroCardPicture } from "@/components/ui/intro-card"
import { QuestionMarks } from "@/components/ui/question"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Chat Test: a test as one conversation, start to result. Someone writes,
// the learner answers, and each answer becomes a message of their own that
// can be pressed and changed. Give it the questions (Chat Question's kinds)
// and who asks them. A tap answers a question in the chat and moves on by
// itself; what is written or built has a pad at the foot, with Send. Nothing
// is marked until it is handed in: the last step names what is still blank,
// then the score comes as a message, the ones to look at first and what each
// should have been. A slip of an accent counts as right and is pointed out;
// accentCost makes it cost something (0.5 is half a point), so a score can
// be 8.5. mark is the app's own marking. marking "each" is for practice:
// each answer is marked as it is sent and cannot be changed after, a right
// one moves on by itself, any other waits for Next so it can be read, and
// the result follows the last one with nothing to hand in.
// It is a screen of its own that scrolls inside itself, as tall as the
// window; className gives it another height. From 1024 the cover stands
// beside the chat. progress picks a test up where it was left, and
// onProgressChange says when to save it.

type ChatTestProgress = {
  answers: Record<string, ChatValue>
  // The question being answered; as many as there are questions means handing in.
  at: number
  // The furthest question reached.
  reached: number
  // How many times each voice message was played.
  played: Record<string, number>
  handedIn: boolean
  // The questions already marked, with marking "each".
  checked?: string[]
}

// right counts in points, so with an accentCost it can be 8.5.
type ChatTestResult = { right: number; of: number; passed?: boolean; marks: Record<string, ChatMark>; answers: Record<string, ChatValue> }

type ChatTestWords = { title: string; say: string; hint?: string }

const defaultLabels = {
  close: "Leave the test",
  back: "The question before",
  skip: "Skip",
  send: "Send",
  count: "{n} of {of}",
  question: "Question {n} of {of}",
  words: "{n} words",
  field: "Your message",
  placeholder: "Write your answer",
  letters: "Letters",
  undo: "Take the last word back",
  allAnswered: "All answered",
  someBlank: "{n} of {of} answered",
  change: "Press any of your messages to change it.",
  blanks: "Still blank. Press one to go back.",
  handIn: "Hand in",
  next: "Next",
  result: "See the result",
  // Between a whole point and a half: "8.5".
  decimal: ".",
  score: "{n} of {of},",
  leave: "Done",
  again: "Take it again",
  perfect: { title: "all right.", say: "Everything is right." } as ChatTestWords,
  passed: { title: "passed.", say: "Nice. Just look at these." } as ChatTestWords,
  failed: { title: "not yet.", say: "Let's look at these again." } as ChatTestWords,
}

type ChatTestLabels = Omit<typeof defaultLabels, "change"> & { change: string }

const fill = (words: string, n: number, of?: number) => words.replace("{n}", String(n)).replace("{of}", String(of))
const start: ChatTestProgress = { answers: {}, at: 0, reached: 0, played: {}, handedIn: false }
const written = (item: ChatItem) => item.kind === "write" || item.kind === "voice" || item.kind === "note"
const inChat = (item: ChatItem) => item.kind === "choice" || item.kind === "pictures" || item.kind === "mistake"

function ChatTest({
  title,
  subtitle,
  subtitleLang,
  media,
  mediaFocus,
  from,
  items,
  pass,
  accentCost = 0,
  marking = "end",
  mark: marker,
  rate,
  onError,
  link,
  progress: progressProp,
  onProgressChange,
  onHandIn,
  onClose,
  onLeave = onClose,
  tools,
  letters = "",
  lang,
  labels: labelsProp,
  questionLabels,
  className,
}: {
  title: string
  subtitle?: string
  subtitleLang?: string
  // The test's picture: beside the chat from 1024, and under the score.
  media: React.ReactNode
  // What to keep in view where the picture is cut tall, as "40% 50%".
  mediaFocus?: string
  // Who asks: an Avatar's child as the face.
  from: { name: string; face?: React.ReactNode }
  items: ChatItem[]
  // How many points pass it, one for each right answer.
  pass?: number
  // What a slip of an accent costs, 0 to 1.
  accentCost?: number
  // When answers are marked: all at the end, or each as it is sent.
  marking?: "end" | "each"
  // The app's own marking, as Chat Question takes it.
  mark?: ChatMarker
  // How fast voice messages play, 1 as recorded.
  rate?: number
  // A voice message's file did not load. That play is not counted.
  onError?: (item: ChatItem) => void
  // The element a question's link renders as: "a" or the app's link.
  link?: React.ElementType
  // Where to start from: a test picked up again, or one already handed in.
  progress?: Partial<ChatTestProgress>
  onProgressChange?: (progress: ChatTestProgress) => void
  onHandIn?: (result: ChatTestResult) => void
  onClose?: () => void
  // After the result; onClose without it.
  onLeave?: () => void
  // At the end of the top row: a Timer, a Theme Toggle.
  tools?: React.ReactNode
  // Letters a keyboard may lack, one button each over the field.
  letters?: string
  // The language being learnt.
  lang?: string
  labels?: Partial<ChatTestLabels>
  questionLabels?: Partial<ChatQuestionLabels>
  className?: string
}) {
  const labels = { ...defaultLabels, ...labelsProp }
  const [progress, setProgress] = React.useState<ChatTestProgress>({ ...start, ...progressProp, reached: Math.max(progressProp?.reached ?? 0, progressProp?.at ?? 0) })
  const { answers, at, reached, played, handedIn } = progress
  const root = React.useRef<HTMLDivElement>(null)
  const full = React.useRef<HTMLSpanElement>(null)
  const pad = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const still = useReducedMotion()
  const item = handedIn ? undefined : items[at]
  const each = marking === "each"
  const checked = progress.checked ?? []
  const done = each && item !== undefined && checked.includes(item.id)

  // A recording can start, and a pause can end, after the answers have moved on.
  const latest = React.useRef(progress)
  const update = (next: Partial<ChatTestProgress>) => {
    const all = { ...latest.current, ...next }
    latest.current = all
    setProgress(all)
    onProgressChange?.(all)
  }
  const go = (to: number, also?: Partial<ChatTestProgress>) => {
    clearTimeout(timer.current)
    update({ ...also, at: to, reached: Math.max(reached, to) })
  }
  // On to the furthest question, or the next one from there.
  const next = (given = answers) => {
    const last = reached === items.length - 1 && chatAnswered(items[reached], given[items[reached].id])
    const to = at < reached ? (last ? items.length : reached) : at + 1
    // Marked along the way, with none left blank: there is nothing to hand in.
    if (each && to >= items.length && items.every((one) => chatAnswered(one, given[one.id]))) return handIn({ at: items.length, reached: items.length })
    go(to, { answers: given })
  }
  // The next step is the result: every question is answered, and this is the last to look at.
  const ends = reached >= items.length - 1 && items.every((one) => chatAnswered(one, answers[one.id]))
  // With marking "each", the answer is marked where it stands. A right one moves on after it has been read out.
  const check = (given = answers) => {
    if (!item || !chatAnswered(item, given[item.id])) return next(given)
    clearTimeout(timer.current)
    update({ answers: given, checked: [...checked, item.id] })
    const { mark } = judgeChat(item, given[item.id], marker)
    const last = reached >= items.length - 1 && items.every((one) => chatAnswered(one, given[one.id]))
    if ((mark === "right" || mark === "unscored") && !last) timer.current = setTimeout(() => next(given), 1300)
  }
  const answer = (value: ChatValue) => {
    if (!item || done) return
    const given = { ...answers, [item.id]: value }
    update({ answers: given })
    clearTimeout(timer.current)
    // A tap is the whole answer: it shows for a moment, then the next message comes.
    if (!inChat(item) && item.kind !== "gap") return
    if (each) check(given)
    else timer.current = setTimeout(() => next(given), 450)
  }
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const scored = items.filter((one) => one.kind !== "note")
  const judge = (given: Record<string, ChatValue>) => {
    const verdicts = Object.fromEntries(items.map((one) => [one.id, judgeChat(one, given[one.id], marker)]))
    const right = Math.round(scored.reduce((sum, one) => sum + chatPoints(verdicts[one.id], accentCost), 0) * 100) / 100
    return { verdicts, right, passed: pass === undefined ? undefined : right >= pass }
  }
  const { verdicts, right, passed } = judge(answers)
  const fine = (one: ChatItem) => chatPoints(verdicts[one.id], accentCost) >= 1
  const handIn = (also?: Partial<ChatTestProgress>) => {
    clearTimeout(timer.current)
    update({ ...also, handedIn: true })
    const given = latest.current.answers
    const { verdicts, right, passed } = judge(given)
    onHandIn?.({ right, of: scored.length, passed, marks: Object.fromEntries(items.map((one) => [one.id, verdicts[one.id].mark])), answers: given })
  }

  const count = (one: ChatItem, by: number) => {
    const { played } = latest.current
    update({ played: { ...played, [one.id]: Math.max(0, (played[one.id] ?? 0) + by) } })
  }

  // The question being answered stands just over the pad; one taller than the room starts at the top.
  const show = React.useCallback((smooth: boolean) => {
    const view = root.current
    const on = view?.querySelector<HTMLElement>("[data-current]")
    if (!view || !on || !pad.current) return
    const top = view.getBoundingClientRect().top + view.querySelector("header")!.offsetHeight + 8
    const end = view.getBoundingClientRect().top + view.clientHeight - pad.current.offsetHeight - 32
    const box = on.getBoundingClientRect()
    view.scrollTo({ top: view.scrollTop + (box.height > end - top && !on.querySelector("[data-state=marked]") ? box.top - top : box.bottom - end), behavior: smooth ? "smooth" : "instant" })
  }, [])
  const first = React.useRef(true)
  React.useEffect(() => {
    const opening = first.current
    first.current = false
    if (handedIn) root.current?.scrollTo({ top: 0 })
    else show(!opening && !still)
    if (opening) return
    // A keyboard goes on from the new message; a mouse can type straight away.
    const field = matchMedia("(pointer: fine)").matches && pad.current?.querySelector("textarea")
    const target = field || root.current?.querySelector<HTMLElement>("[data-focus]")
    target?.focus({ preventScroll: true })
  }, [at, handedIn, still, show])
  React.useEffect(() => show(false), [answers, show])
  // Marked: the mark is in view, and a keyboard is on the way on.
  React.useEffect(() => {
    if (!done) return
    show(!still)
    pad.current?.querySelector<HTMLElement>("[data-next]")?.focus({ preventScroll: true })
  }, [done, at, still, show])

  // A touch keyboard covers the foot of the window, and Safari then pushes the
  // page up to show the field and shrinks innerHeight to match. So what is
  // covered is told from 100dvh, which stays as it was. The chat gets as
  // tall as what is left, and where it fills the window it stays at the top
  // of what can be seen: as the page itself, or laid over one, which keeps
  // its place. In a longer page it only gets shorter. On a phone held
  // sideways only the field is left over the keyboard.
  React.useEffect(() => {
    const view = window.visualViewport
    if (!view) return
    let covered = 0
    let shift = 0
    let fills = false
    let over = false
    let frame = 0
    let until = 0
    const fit = () => {
      const chat = root.current
      if (!chat) return
      const whole = full.current?.offsetHeight ?? window.innerHeight
      // Zoomed in by pinching, the view is smaller for another reason.
      const now = view.scale > 1.01 ? 0 : Math.max(0, Math.round(whole - view.height))
      if (now && !covered) {
        const box = chat.getBoundingClientRect()
        over = false
        for (let part: HTMLElement | null = chat; part && !over; part = part.parentElement) over = getComputedStyle(part).position === "fixed"
        // Over a page, how long it is and where it stands say nothing. As the
        // page, Safari's own bars can leave it a little longer than the window.
        const alone = over || document.documentElement.scrollHeight - whole < 120
        fills = alone && Math.abs(box.top + (over ? 0 : window.scrollY)) < 2 && Math.abs(box.height - whole) < 2
      }
      const changed = now !== covered
      covered = now
      if (changed) chat.style.setProperty("--chat-keyboard", `${covered}px`)
      if (fills) {
        if (!over && window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" })
        // Never further than the keyboard is tall, so nothing is left behind once it closes.
        const top = Math.min(view.offsetTop, covered)
        shift = covered ? Math.round(top - (chat.getBoundingClientRect().top - shift)) : 0
        chat.style.translate = shift ? `0 ${shift}px` : ""
        if (!covered) fills = false
      }
      // Only when the height changes: scrolling back to read is left alone.
      if (changed) show(false)
    }
    // Safari can move the view once more after its last event, so it is
    // followed for a moment longer.
    const settle = () => {
      fit()
      frame = performance.now() < until ? requestAnimationFrame(settle) : 0
    }
    const follow = () => {
      until = performance.now() + 600
      if (frame) fit()
      else settle()
    }
    view.addEventListener("resize", follow)
    view.addEventListener("scroll", follow)
    window.addEventListener("scroll", follow, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      view.removeEventListener("resize", follow)
      view.removeEventListener("scroll", follow)
      window.removeEventListener("scroll", follow)
    }
  }, [show])

  const face = from.face && <Avatar size="lg">{from.face}</Avatar>
  const order = handedIn ? [...items].sort((a, b) => Number(fine(a) || a.kind === "note") - Number(fine(b) || b.kind === "note")) : items.slice(0, reached + 1)
  const verdict = right === scored.length ? labels.perfect : passed === false ? labels.failed : labels.passed
  const score = <>{labels.score.replace("{n}", String(right).replace(".", labels.decimal)).replace("{of}", String(scored.length))}<span lang={lang} className="block text-on-scrim/62">{verdict.title}</span></>
  const cover = (words: React.ReactNode, className: string) => (
    <IntroCardPicture media={media} className={className}>
      <div className="text-[length:var(--text-opener,var(--text-page-title))] leading-(--text-opener--line-height,var(--text-page-title--line-height)) font-medium tracking-(--text-opener--letter-spacing,var(--text-page-title--letter-spacing)) wrap-break-word">{words}</div>
    </IntroCardPicture>
  )

  return (
    <div
      ref={root}
      data-slot="chat-test"
      data-register="reading"
      style={mediaFocus ? ({ "--chat-focus": mediaFocus } as React.CSSProperties) : undefined}
      className={cn("relative [container-type:size] h-[calc(100dvh-var(--chat-keyboard,0px))] overflow-x-hidden overflow-y-auto overscroll-contain bg-background text-foreground [scrollbar-width:thin]", className)}
    >
      <span aria-hidden="true" className="absolute size-0 overflow-hidden"><span ref={full} className="block h-dvh" /></span>
      <div className="flex min-h-full">
        <div className="mx-auto grid w-full max-w-160 px-3.5 @4xl:max-w-300 @4xl:grid-cols-[5fr_6fr] @4xl:gap-16 @4xl:px-8">
          <div aria-hidden="true" className="hidden @4xl:block">
            {cover(handedIn ? score : <>{title}{subtitle && <span lang={subtitleLang} className="block text-on-scrim/62">{subtitle}</span>}</>, "sticky top-6 my-6 [&_img]:object-(--chat-focus,center) h-[calc(100cqh-(--spacing(12)))]")}
          </div>
          <div className="flex min-w-0 flex-col">
            <header className="sticky top-0 z-10 flex flex-col gap-3 bg-background pt-2.5 pb-3 @4xl:pt-6 [@container(height<12rem)]:static">
              <h1 className="sr-only">{title}</h1>
              <div className="flex items-center gap-3">
                {onClose && <Button variant="secondary" size="icon-xl" className="rounded-full" aria-label={labels.close} onClick={onClose}><CloseIcon /></Button>}
                {face}
                <p className="min-w-0 flex-1 text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium wrap-break-word">{from.name}</p>
                {tools && <div className="flex shrink-0 items-center gap-1">{tools}</div>}
              </div>
              <QuestionMarks
                className="*:h-1"
                marks={items.map((one, n) => {
                  const { mark } = verdicts[one.id]
                  if (handedIn || (each && checked.includes(one.id))) return mark === "unscored" ? "answered" : mark === "blank" ? "wrong" : mark
                  return n === at ? "open" : chatAnswered(one, answers[one.id]) ? "answered" : "todo"
                })}
              />
            </header>

            <div className="flex flex-col gap-5 pt-2 pb-6">
              {handedIn && (
                <div data-focus tabIndex={-1} className="flex flex-col gap-2 pb-2 outline-none">
                  {/* With room for the side picture, the score stands there. */}
                  <div className="@4xl:sr-only">{cover(<h2>{score}</h2>, "min-h-64 w-full max-w-100 rounded-3xl rounded-es-lg md:min-h-64")}</div>
                  <Bubble variant="secondary">
                    <BubbleContent className="rounded-3xl rounded-es-lg px-4 py-2.5">
                      <p lang={lang} className="text-[length:var(--text-body)] leading-(--text-body--line-height)">{verdict.say}</p>
                      {verdict.hint && <p className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{verdict.hint}</p>}
                    </BubbleContent>
                  </Bubble>
                </div>
              )}
              {order.map((one, n) => {
                const on = one === item
                return (
                  <div key={one.id} data-current={on || (at === items.length && !handedIn && n === order.length - 1) || undefined} className="flex flex-col gap-3">
                    {one.part && !handedIn && <p className="px-1 pt-3 text-sm text-muted-foreground">{one.part}</p>}
                    <div
                      role="group"
                      tabIndex={-1}
                      data-focus={on || undefined}
                      aria-label={fill(labels.question, items.indexOf(one) + 1, items.length)}
                      className={cn("outline-none", on && n > 0 && at === reached && "duration-move ease-drum animate-in fade-in slide-in-from-bottom-3 motion-reduce:slide-in-from-bottom-0")}
                    >
                      <ChatQuestion
                        item={one}
                        value={answers[one.id]}
                        onValueChange={answer}
                        state={handedIn || (each && checked.includes(one.id)) ? "marked" : on ? "open" : "answered"}
                        onChange={() => go(items.indexOf(one))}
                        mark={marker}
                        link={link}
                        announce={each && !handedIn}
                        played={played[one.id]}
                        onPlayed={() => count(one, 1)}
                        rate={rate}
                        onError={(started) => {
                          if (started) count(one, -1)
                          onError?.(one)
                        }}
                        lang={lang}
                        labels={questionLabels}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            <div ref={pad} className="sticky bottom-0 z-10 -mx-1.5 mt-auto pb-2 @4xl:pb-6 [@container(height<12rem)]:bg-background">
              <div data-slot="chat-pad" className={cn("flex flex-col gap-3 rounded-4xl bg-popover shadow-paper", handedIn || done || (item && (inChat(item) || item.kind === "match")) ? "p-2" : "p-3")}>
                {handedIn ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Button variant="secondary" className={big} onClick={() => update(each ? { ...start, checked: [] } : start)}>{labels.again}</Button>
                    {onLeave && <Button className={big} onClick={onLeave}>{labels.leave}</Button>}
                  </div>
                ) : done ? (
                  <div className="flex items-center justify-between gap-2">
                    <Button variant="secondary" size="icon-xl" className="rounded-full" aria-label={labels.back} disabled={at === 0} onClick={() => go(at - 1)}><ChevronUpIcon /></Button>
                    <span className="text-sm text-muted-foreground tabular-nums">{fill(labels.count, at + 1, items.length)}</span>
                    <Button data-next className={big} onClick={() => next()}>{ends ? labels.result : labels.next}</Button>
                  </div>
                ) : item ? (
                  <Pad key={item.id} item={item} value={answers[item.id]} onAnswer={answer} letters={letters} lang={lang} labels={labels} onSend={() => (each ? check() : next())} each={each} onBack={at > 0 ? () => go(at - 1) : undefined} n={at + 1} of={items.length} />
                ) : (
                  <HandIn items={items} answers={answers} labels={labels} each={each} onGo={go} onHandIn={() => handIn()} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const big = "h-11 rounded-full px-5 text-[length:var(--text-copy)] leading-(--text-copy--line-height)"
const key = "h-11 rounded-xl bg-secondary text-[length:var(--text-body)] leading-(--text-body--line-height) font-normal text-foreground"

// What the answer is made with, and the way on.
function Pad({ item, value, onAnswer, letters, lang, labels, each, onSend, onBack, n, of }: { item: ChatItem; value?: ChatValue; onAnswer: (value: ChatValue) => void; letters: string; lang?: string; labels: ChatTestLabels; each: boolean; onSend: () => void; onBack?: () => void; n: number; of: number }) {
  const field = React.useRef<HTMLTextAreaElement>(null)
  const words = typeof value === "string" ? value : ""
  const built = Array.isArray(value) ? value : []
  const sent = chatAnswered(item, value)
  const type = (letter: string) => {
    const box = field.current
    if (!box) return
    box.setRangeText(letter, box.selectionStart, box.selectionEnd, "end")
    onAnswer(box.value)
    box.focus({ preventScroll: true })
  }
  return (
    <>
      {item.kind === "gap" && (
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {item.options.map((option) => (
            <Button key={option} variant="secondary" lang={lang} aria-pressed={value === option} onClick={() => onAnswer(option)} className={cn(key, "h-12 aria-pressed:bg-foreground aria-pressed:text-background")}>{option}</Button>
          ))}
        </div>
      )}
      {item.kind === "build" && (
        <div className="flex flex-wrap gap-1.5">
          {chatTiles(item).map((word, at) => (
            <Button key={at} variant="secondary" lang={lang} disabled={built.includes(at)} onClick={() => onAnswer([...built, at])} className={cn(key, "h-12 px-3.5")}>{word}</Button>
          ))}
          {built.length > 0 && <Button variant="ghost" size="icon-xl" className="size-12 rounded-xl" aria-label={labels.undo} onClick={() => onAnswer(built.slice(0, -1))}><ArrowLeftIcon /></Button>}
        </div>
      )}
      {written(item) && (
        <>
          <textarea
            ref={field}
            rows={item.kind === "note" ? 3 : 1}
            value={words}
            onChange={(event) => onAnswer(event.target.value.replace(/\n/g, " "))}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.nativeEvent.isComposing) return
              event.preventDefault()
              // One Enter too many is not a skip.
              if (sent || !each) onSend()
            }}
            lang={lang}
            aria-label={labels.field}
            placeholder={labels.placeholder}
            autoComplete="off"
            autoCapitalize="sentences"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="field-sizing-content max-h-40 w-full resize-none rounded-2xl bg-secondary px-4 py-2.5 text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground outline-none placeholder:text-muted-foreground"
          />
          {letters && (
            <div role="group" aria-label={labels.letters} className="-mx-3 flex [@container(height<12rem)]:hidden gap-1.5 overflow-x-auto px-3 [scrollbar-width:none]">
              {[...letters].map((letter) => (
                <Button key={letter} variant="secondary" lang={lang} onPointerDown={(event) => event.preventDefault()} onClick={() => type(letter)} className={cn(key, "min-w-10 flex-1 px-0")}>{letter}</Button>
              ))}
            </div>
          )}
        </>
      )}
      <div className="flex items-center justify-between gap-2 [@container(height<12rem)]:hidden">
        <Button variant="secondary" size="icon-xl" className="rounded-full" aria-label={labels.back} disabled={!onBack} onClick={onBack}><ChevronUpIcon /></Button>
        <span className="text-sm text-muted-foreground tabular-nums">{item.kind === "note" ? fill(labels.words, words.trim() ? words.trim().split(/\s+/).length : 0) : fill(labels.count, n, of)}</span>
        <Button variant={sent ? "default" : "secondary"} className={big} onClick={onSend}>{sent ? labels.send : labels.skip}</Button>
      </div>
    </>
  )
}

// Before it is marked: what is still blank, one press away.
function HandIn({ items, answers, labels, each, onGo, onHandIn }: { items: ChatItem[]; answers: Record<string, ChatValue>; labels: ChatTestLabels; each: boolean; onGo: (at: number) => void; onHandIn: () => void }) {
  const blank = items.flatMap((item, at) => (chatAnswered(item, answers[item.id]) ? [] : [at]))
  return (
    <>
      <div data-focus tabIndex={-1} className="px-1.5 pt-1 outline-none">
        <h2 className="text-[length:var(--text-lead)] leading-(--text-lead--line-height) font-medium">{blank.length ? fill(labels.someBlank, items.length - blank.length, items.length) : labels.allAnswered}</h2>
        {(blank.length > 0 || !each) && <p className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{blank.length ? labels.blanks : labels.change}</p>}
      </div>
      {blank.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {blank.map((at) => (
            <Button key={at} variant="secondary" aria-label={fill(labels.question, at + 1, items.length)} onClick={() => onGo(at)} className={cn(key, "min-w-11 px-3 tabular-nums")}>{at + 1}</Button>
          ))}
        </div>
      )}
      <Button className={big} onClick={onHandIn}>{each ? labels.result : labels.handIn}</Button>
    </>
  )
}

export { ChatTest, type ChatTestProgress, type ChatTestResult }

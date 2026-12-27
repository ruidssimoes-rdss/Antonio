"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowRightIcon, CheckIcon, CloseIcon } from "@/components/icons"
import { markAnswer, type AnswerMark, type AnswerVerdict } from "@/components/ui/answer-field"
import { Avatar } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { ListenPlayer } from "@/components/ui/listen-player"

// Chat Question: one question of a test, asked as a message. The other
// person's message is grey and on the left; the answer is the learner's own
// message, in the brand and on the right. Ten kinds. Answered in the chat:
// choice (rows in a card, under a picture, a Chat Ticket or nothing; look
// "replies" shows them as messages to send, look "pair" side by side for
// true or false), pictures, mistake (the wrong word in someone's message)
// and match. Answered from a pad the screen brings: gap, build, voice (a
// recording with a set number of plays), write and note (a longer message,
// never scored); here the sentence fills in as the learner's message.
// state "open" is the one to answer now; "answered" folds the choices away
// and leaves the answer, which onChange reopens; "marked" says right,
// almost or wrong in words under it, with what it should have been.
// Nothing says how an answer did before that; when it does, it is read out.
// A question can carry why, the reason in a line, and link, the part of a
// lesson that teaches it: both stand under what it should have been. mark
// is the app's own marking, with a note if it likes; undefined leaves that
// answer to the marking here. chatPoints is what a mark is worth, and
// accentCost what an almost costs. rate is how fast a voice message plays,
// onError says its file did not load. Chat Test runs a whole test.

type ChatSay = {
  // The message, in the language being learnt.
  say?: string
  // The quiet line under it: what it means, or what to do.
  hint?: string
}

type ChatItem = ChatSay & {
  id: string
  // Starts a part of the test, as a quiet line over the message.
  part?: string
  // Why the answer is what it is, once it is marked and was not right.
  why?: React.ReactNode
  // Where it is taught, under why: "Read §3".
  link?: { label: string; href: string }
} & (
    | { kind: "choice"; options: string[]; answer: string; look?: "rows" | "replies" | "pair"; media?: React.ReactNode; detail?: React.ReactNode; ask?: string }
    | { kind: "pictures"; options: { value: string; label: string; media: React.ReactNode }[]; answer: string }
    | { kind: "mistake"; from: { name: string; face?: React.ReactNode }; text: string; answer: string; fixed: string }
    | { kind: "match"; pairs: { term: string; meaning: string }[] }
    // The gap in text is three underscores.
    | { kind: "gap"; text: string; options: string[]; answer: string }
    | { kind: "build"; tiles: string[]; distractors?: string[]; answer: string; accept?: string[] }
    | { kind: "voice"; answer: string; accept?: string[]; src?: string; seconds?: number; plays?: number }
    | { kind: "write"; answer: string; accept?: string[] }
    | { kind: "note" }
  )

// Words for most; places in chatTiles for build; for match, one meaning's
// place for each term, -1 while it is empty.
type ChatValue = string | number[]
type ChatMark = AnswerMark | "blank" | "unscored"
type ChatVerdict = Omit<AnswerVerdict, "mark"> & { mark: ChatMark }
// answer is the learner's words (a match: the meanings in order, with commas); value is the answer as it is kept.
type ChatMarker = (item: ChatItem, answer: string, value: ChatValue) => AnswerMark | AnswerVerdict | undefined

const defaultLabels = {
  change: "Change this answer",
  skipped: "Skipped",
  right: "Right",
  almost: "Almost. Mind the accent:",
  // An almost the app gave with a note of its own, which stands under the answer.
  close: "Almost. It should be:",
  wrong: "It should be:",
  unscored: "Not scored",
  picture: "Your picture",
  empty: "empty",
  play: "Play the message",
  left: "{n} left",
  failed: "The recording didn't load. Try again.",
  retry: "Try again",
}
type ChatQuestionLabels = typeof defaultLabels

const text = {
  body: "text-[length:var(--text-body)] leading-(--text-body--line-height)",
  copy: "text-[length:var(--text-copy)] leading-(--text-copy--line-height)",
}
const row = "rounded-2xl bg-on-sunken text-foreground"
const press = "transition duration-quick ease-even outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
const pick = "aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:hover:bg-foreground"

// The words to build from, sorted, so their order never gives the answer away.
const chatTiles = (item: ChatItem) => (item.kind === "build" ? [...item.tiles, ...(item.distractors ?? [])].sort((a, b) => a.localeCompare(b)) : [])
const chatWords = (item: ChatItem, value?: ChatValue) => (Array.isArray(value) ? value.map((at) => chatTiles(item)[at]).join(" ") : (value ?? ""))
const chatAnswered = (item: ChatItem, value?: ChatValue) =>
  item.kind === "match" ? Array.isArray(value) && value.length === item.pairs.length && !value.includes(-1) : chatWords(item, value).trim() !== ""

function markChat(item: ChatItem, value?: ChatValue): ChatMark {
  if (item.kind === "note") return "unscored"
  if (!chatAnswered(item, value)) return "blank"
  if (item.kind === "match") return (value as number[]).every((meaning, at) => item.pairs[meaning].meaning === item.pairs[at].meaning) ? "right" : "wrong"
  const words = chatWords(item, value)
  if (item.kind === "build" || item.kind === "voice" || item.kind === "write") return markAnswer(words, item.answer, item.accept)
  return words === item.answer ? "right" : "wrong"
}

// The app's marking first, then markChat. A blank and a note are never the app's to mark.
function judgeChat(item: ChatItem, value?: ChatValue, marker?: ChatMarker): ChatVerdict {
  const mark = markChat(item, value)
  if (!marker || value === undefined || mark === "blank" || mark === "unscored") return { mark }
  const words = item.kind === "match" ? (value as number[]).map((at) => item.pairs[at].meaning).join(", ") : chatWords(item, value)
  const own = marker(item, words, value)
  return own === undefined ? { mark } : typeof own === "string" ? { mark: own } : own
}

// What a mark is worth, 0 to 1: an almost loses accentCost, unless the app said what it is worth.
const chatPoints = ({ mark, points }: ChatVerdict, accentCost = 0) => points ?? (mark === "right" ? 1 : mark === "almost" ? 1 - accentCost : 0)

function Said({ say, hint, lang }: ChatSay & { lang?: string }) {
  return (
    <>
      {say && <p lang={lang} className={text.body}>{say}</p>}
      {hint && <p className={cn(text.copy, "text-muted-foreground")}>{hint}</p>}
    </>
  )
}

function Theirs(props: React.ComponentProps<"div">) {
  return (
    <Bubble variant="secondary">
      <BubbleContent className="rounded-3xl rounded-es-lg px-4 py-2.5" {...props} />
    </Bubble>
  )
}

// A message with something in it: a picture, a ticket, answers to choose from.
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-card" className={cn("flex w-full max-w-100 flex-col gap-1.5 self-start overflow-hidden rounded-3xl rounded-es-lg bg-secondary p-1.5 text-foreground", className)} {...props} />
}

// ChatTicket: a small thing to read inside a message, such as a ticket, a
// timetable or a tide table: two figures across the top, facts under a
// dashed line.
function ChatTicket({ start, end, facts, lang }: { start: { label: string; value: string }; end: { label: string; value: string }; facts?: { label: string; value: string }[]; lang?: string }) {
  const side = (at: { label: string; value: string }, className?: string) => (
    <div className={className}>
      <dt className="text-sm text-muted-foreground">{at.label}</dt>
      <dd className="text-[length:var(--text-lead)] leading-(--text-lead--line-height) font-medium tabular-nums">{at.value}</dd>
    </div>
  )
  return (
    <div data-slot="chat-ticket" lang={lang} className={row}>
      <dl className="flex items-center justify-between gap-3 px-4 py-3">
        {side(start)}
        <div aria-hidden="true" className="text-primary"><ArrowRightIcon className="size-4" /></div>
        {side(end, "text-end")}
      </dl>
      {facts && (
        <dl className="flex flex-wrap justify-between gap-x-4 gap-y-2 border-t border-dashed border-control-edge px-4 py-3">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className={text.copy}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}

// Without a file, the bar runs for as long as the recording would.
function Voice({ item, played, onPlayed, rate = 1, onError, labels }: { item: Extract<ChatItem, { kind: "voice" }>; played: number; onPlayed?: () => void; rate?: number; onError?: (started: boolean) => void; labels: ChatQuestionLabels }) {
  const [at, setAt] = React.useState<number>()
  const seconds = (item.seconds ?? 3) / rate
  const running = at !== undefined
  React.useEffect(() => {
    if (!running) return
    const start = Date.now()
    const tick = setInterval(() => {
      const gone = (Date.now() - start) / (seconds * 10)
      setAt(gone >= 100 ? undefined : gone)
    }, 60)
    return () => clearInterval(tick)
  }, [running, seconds])
  return (
    <ListenPlayer
      look="wave"
      src={item.src}
      rate={rate}
      onError={onError}
      {...(item.src ? {} : { playing: running, value: at ?? 0, duration: seconds })}
      playsLeft={Math.max(0, (item.plays ?? 2) - played)}
      onPlay={() => {
        if (!item.src) setAt(0)
        onPlayed?.()
      }}
      labels={{ play: labels.play, left: labels.left, failed: labels.failed, retry: labels.retry }}
      className="w-full max-w-88 self-start rounded-es-lg"
    />
  )
}

function ChatQuestion({
  item,
  value,
  onValueChange,
  state = "open",
  onChange,
  played = 0,
  onPlayed,
  rate,
  onError,
  mark: marker,
  link = "a",
  announce = true,
  lang,
  labels: labelsProp,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange" | "onError"> & {
  item: ChatItem
  value?: ChatValue
  onValueChange?: (value: ChatValue) => void
  state?: "open" | "answered" | "marked"
  // The answer was pressed, to change it.
  onChange?: () => void
  // How many times a voice message has been played.
  played?: number
  onPlayed?: () => void
  // How fast a voice message plays, 1 as recorded.
  rate?: number
  // Its file did not load. started: it broke off while playing, after onPlayed.
  onError?: (started: boolean) => void
  // The app's own marking, in place of the one here.
  mark?: ChatMarker
  // The element a question's link renders as: "a" or the app's link.
  link?: React.ElementType
  // Read the mark out when it appears. Off where many are marked at once.
  announce?: boolean
  // The language being learnt.
  lang?: string
  labels?: Partial<ChatQuestionLabels>
}) {
  const labels = { ...defaultLabels, ...labelsProp }
  const open = state === "open"
  const verdict = state === "marked" ? judgeChat(item, value, marker) : undefined
  const choose = (next: string) => ({ type: "button" as const, "aria-pressed": value === next, onClick: () => onValueChange?.(next) })

  const asked = () => {
    switch (item.kind) {
      case "choice": {
        const replies = item.look === "replies"
        if (replies || (!open && !item.media && !item.detail && !item.ask))
          return (
            <>
              <Theirs><Said {...item} lang={lang} /></Theirs>
              {open && (
                <div className="flex max-w-5/6 flex-col items-end gap-2 self-end">
                  {item.options.map((option) => (
                    <button key={option} lang={lang} {...choose(option)} className={cn("min-h-12 rounded-3xl rounded-ee-lg bg-bubble-tint px-4 py-2.5 text-start text-foreground hover:bg-bubble-tint-hover aria-pressed:bg-primary aria-pressed:text-primary-foreground", press, text.body)}>
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </>
          )
        return (
          <Card>
            {item.media && <div className={cn("overflow-hidden rounded-2xl *:size-full *:object-cover", open ? "h-48" : "h-28")}>{item.media}</div>}
            {(item.say || item.hint) && <div className="px-2.5 py-1.5"><Said {...item} lang={lang} /></div>}
            {item.detail}
            {item.ask && <p lang={lang} className={cn("px-2.5 py-1.5", text.body)}>{item.ask}</p>}
            {open && (
              <div className={cn("grid gap-1.5", item.look === "pair" && "grid-cols-2")}>
                {item.options.map((option) => (
                  <button key={option} lang={lang} {...choose(option)} className={cn("min-h-12 px-3.5 py-2.5 text-start hover:bg-tint-secondary", row, press, pick, text.body)}>
                    {option}
                  </button>
                ))}
              </div>
            )}
          </Card>
        )
      }
      case "pictures":
        return (
          <>
            <Theirs><Said {...item} lang={lang} /></Theirs>
            {open && (
              <div className="grid w-full max-w-105 grid-cols-2 gap-1.5 self-start">
                {item.options.map((option) => (
                  <button key={option.value} aria-label={option.label} {...choose(option.value)} className={cn("h-32 overflow-hidden rounded-2xl *:size-full *:object-cover aria-pressed:ring-3 aria-pressed:ring-primary", press)}>
                    {option.media}
                  </button>
                ))}
              </div>
            )}
          </>
        )
      case "mistake":
        return (
          <>
            {(item.say || item.hint) && <Theirs><Said {...item} lang={lang} /></Theirs>}
            <Card className="w-fit gap-2 px-4 py-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                {item.from.face && <Avatar size="sm">{item.from.face}</Avatar>}
                {item.from.name}
              </div>
              {open ? (
                <div lang={lang} className={cn("-mx-1.5 flex flex-wrap", text.body)}>
                  {item.text.split(" ").map((word, at) => (
                    <button key={at} {...choose(word)} className={cn("h-11 min-w-8 rounded-lg px-1.5 text-center hover:bg-tint-secondary aria-pressed:bg-primary aria-pressed:text-primary-foreground", press)}>
                      {word}
                    </button>
                  ))}
                </div>
              ) : (
                <p lang={lang} className={text.body}>{item.text}</p>
              )}
            </Card>
          </>
        )
      case "match":
        return <Match item={item} value={value} onValueChange={open ? onValueChange : undefined} lang={lang} labels={labels} />
      case "voice":
        return (
          <>
            <Voice item={item} played={played} onPlayed={onPlayed} rate={rate} onError={onError} labels={labels} />
            {(item.say || item.hint) && <div className="px-2"><Said {...item} lang={lang} /></div>}
          </>
        )
      default:
        return <Theirs><Said {...item} lang={lang} /></Theirs>
    }
  }

  return (
    <div data-slot="chat-question" data-kind={item.kind} data-state={state} className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      {asked()}
      <Mine item={item} value={value} state={state} mark={verdict?.mark} onChange={onChange} lang={lang} labels={labels} />
      {/* There before the mark is, so a screen reader hears it arrive. */}
      <div role={announce ? "status" : undefined} className="flex flex-col empty:-mt-2">
        {verdict && <Marked item={item} verdict={verdict} link={link} lang={lang} labels={labels} />}
      </div>
    </div>
  )
}

function Match({ item, value, onValueChange, lang, labels }: { item: Extract<ChatItem, { kind: "match" }>; value?: ChatValue; onValueChange?: (value: ChatValue) => void; lang?: string; labels: ChatQuestionLabels }) {
  const chosen = Array.isArray(value) && value.length === item.pairs.length ? value : item.pairs.map(() => -1)
  const next = chosen.indexOf(-1)
  const bank = item.pairs.map((_, at) => at).sort((a, b) => item.pairs[a].meaning.localeCompare(item.pairs[b].meaning))
  if (!onValueChange) return <Theirs><Said {...item} lang={lang} /></Theirs>
  return (
    <Card>
      {(item.say || item.hint) && <div className="px-2.5 py-1.5"><Said {...item} lang={lang} /></div>}
      {item.pairs.map((pair, at) => (
        <div key={pair.term} className="grid grid-cols-2 items-center gap-1.5">
          <span lang={lang} className={cn("px-2.5 py-2", text.body)}>{pair.term}</span>
          {chosen[at] < 0 ? (
            <span className={cn("min-h-12 rounded-2xl", at === next ? "bg-bubble-tint" : "bg-secondary")}><span className="sr-only">{labels.empty}</span></span>
          ) : (
            <button type="button" onClick={() => onValueChange(chosen.map((meaning, other) => (other === at ? -1 : meaning)))} className={cn("min-h-12 px-3.5 py-2.5 text-start hover:bg-tint-secondary", row, press, text.copy)}>
              {item.pairs[chosen[at]].meaning}
            </button>
          )}
        </div>
      ))}
      <div className="flex flex-wrap gap-1.5 pt-1.5">
        {bank.map((at) => (
          <button key={at} type="button" disabled={chosen.includes(at) || next < 0} onClick={() => onValueChange(chosen.map((meaning, other) => (other === next ? at : meaning)))} className={cn("min-h-12 px-3.5 py-2.5 hover:bg-tint-secondary disabled:pointer-events-none", chosen.includes(at) && "invisible", row, press, text.copy)}>
            {item.pairs[at].meaning}
          </button>
        ))}
      </div>
    </Card>
  )
}

const mine = "rounded-3xl rounded-ee-lg px-4 py-2.5"

// The learner's own message: filling in, sent, or skipped.
function Mine({ item, value, state, mark, onChange, lang, labels }: { item: ChatItem; value?: ChatValue; state: "open" | "answered" | "marked"; mark?: ChatMark; onChange?: () => void; lang?: string; labels: ChatQuestionLabels }) {
  const words = chatWords(item, value)
  const gap = (empty: string) => <span className={cn("inline-block min-h-7 align-top", !words && `border-b-2 border-primary/60 ${empty}`)}>{words}</span>
  if (state === "open") {
    if (item.kind === "choice" || item.kind === "pictures" || item.kind === "mistake" || item.kind === "match") return null
    const [before, after] = item.kind === "gap" ? item.text.split("___") : ["", ""]
    return (
      <Bubble variant="tinted" align="end">
        <BubbleContent aria-live="polite" lang={lang} className={cn(mine, "whitespace-pre-wrap", text.body)}>{before}{gap(item.kind === "gap" ? "w-20" : "w-36")}{after}</BubbleContent>
      </Bubble>
    )
  }

  const sent = chatAnswered(item, value)
  const wrong = sent && mark === "wrong"
  const picture = item.kind === "pictures" && item.options.find((option) => option.value === value)
  let said: React.ReactNode = item.kind === "gap" ? item.text.replace("___", words) : words
  if (picture) said = <span className="block h-24 w-38 overflow-hidden rounded-2xl rounded-ee-sm *:size-full *:object-cover">{picture.media}</span>
  else if (item.kind === "match" && sent)
    said = (
      <span className="grid grid-cols-[auto_auto] gap-x-4">
        {item.pairs.map((pair, at) => (
          <React.Fragment key={pair.term}>
            <span>{pair.term}</span>
            <span lang="" className={cn(mark && mark !== "right" && (value as number[])[at] !== at && "line-through")}>{item.pairs[(value as number[])[at]].meaning}</span>
          </React.Fragment>
        ))}
      </span>
    )
  else if (wrong) said = <s className="decoration-2">{said}</s>
  return (
    <Bubble variant={sent ? "default" : "outline"} align="end">
      <BubbleContent
        lang={sent ? lang : undefined}
        className={cn(mine, text.body, picture && "p-1", !sent && "text-muted-foreground")}
        render={state === "answered" && onChange ? <button type="button" onClick={onChange} title={labels.change} /> : undefined}
      >
        {sent ? said : labels.skipped}
        {picture && <span className="sr-only">{labels.picture}: {picture.label}</span>}
      </BubbleContent>
    </Bubble>
  )
}

function Marked({ item, verdict: { mark, note }, link: Link, lang, labels }: { item: ChatItem; verdict: ChatVerdict; link: React.ElementType; lang?: string; labels: ChatQuestionLabels }) {
  const quiet = cn(text.copy, "text-muted-foreground")
  if (mark === "right" || item.kind === "note") {
    const line = (
      <p className={cn("flex items-center gap-1.5 self-end pe-1 text-sm", mark === "right" ? "text-success-ink" : "text-muted-foreground")}>
        {mark === "right" && <CheckIcon className="size-4" />}
        {mark === "right" ? labels.right : labels.unscored}
      </p>
    )
    return note ? <>{line}<p className="max-w-5/6 self-end pe-1 text-end text-sm text-muted-foreground">{note}</p></> : line
  }
  const should = () => {
    if (item.kind === "pictures") {
      const right = item.options.find((option) => option.value === item.answer)
      return <span className="mt-1 mb-0.5 block h-24 w-38 overflow-hidden rounded-2xl *:size-full *:object-cover">{right?.media}<span className="sr-only">{right?.label}</span></span>
    }
    if (item.kind === "match")
      return (
        <span className={cn("grid grid-cols-[auto_auto] justify-start gap-x-4", text.body)}>
          {item.pairs.map((pair) => (
            <React.Fragment key={pair.term}><span lang={lang}>{pair.term}</span><span>{pair.meaning}</span></React.Fragment>
          ))}
        </span>
      )
    return <span lang={lang} className={cn("block font-medium", text.body)}>{item.kind === "gap" ? item.text.replace("___", item.answer) : item.kind === "mistake" ? item.fixed : item.answer}</span>
  }
  const almost = mark === "almost"
  return (
    <Theirs>
      <span className={cn("flex items-center gap-1.5", text.copy, almost ? "text-warning-ink" : "text-destructive-ink")}>
        {almost ? <CheckIcon className="size-4" /> : <CloseIcon className="size-4" />}
        {almost ? (note ? labels.close : labels.almost) : labels.wrong}
      </span>
      {should()}
      {note && <p className={cn("mt-1", quiet)}>{note}</p>}
      {item.why && <p className={cn("mt-1", quiet)}>{item.why}</p>}
      {item.link && (
        <Link href={item.link.href} className={cn("relative mt-1 flex w-fit items-center gap-1 rounded-md font-medium text-foreground underline-offset-4 touch-target hover:underline", press, text.copy)}>
          {item.link.label}
          <ArrowRightIcon className="size-4" />
        </Link>
      )}
    </Theirs>
  )
}

export { ChatQuestion, ChatTicket, chatAnswered, chatPoints, chatTiles, chatWords, judgeChat, markChat, type ChatItem, type ChatMark, type ChatMarker, type ChatQuestionLabels, type ChatValue, type ChatVerdict }

"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, BackTenIcon, CheckIcon, ForwardTenIcon, HeadphonesIcon, PauseIcon, PlayIcon, RefreshCwIcon, RotateCwIcon, TranscriptIcon, XIcon } from "@/components/icons"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { GlassBar } from "@/components/ui/glass-nav"
import { Narrator, type NarratorProps } from "@/components/ui/narrator"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { useStageTheme, withStageTheme } from "@/components/ui/stage-theme"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Read-along Player: the controls of a lesson that is read aloud, in three
// parts that share one set of values. The app owns the audio: they take
// values and call handlers.
// Read Along Start is the teacher's face at the top of the lesson: press it
// and the voice starts. Once the bar is there it leaves, so the teacher is on
// screen once. The face goes in teacher.face (an image, a drawing);
// without one it is the first letter of the name.
// Read Along Player floats at the foot in separate pieces of Glass Nav's glass,
// shown once the voice has been started: the place, the teacher, the three
// that play, and one or two more. The page blurs and fades under them.
// The place is one solid bar in the app's paint, --player-paint; without one it
// is the ink that Play is in.
// The teacher's face opens the parts, who reads and, where another button has
// its place, the speed.
// It follows its own width: two rows on a phone, one from 672. The listening
// view keeps the two rows at every size, so play stands under the Narrator.
// Space plays and pauses and the left and right arrows skip, unless a field or
// a control has the focus.
// Playing, paused and a new part are said to a screen reader.
// Read Along Listen is for listening without reading: the Narrator speaks in
// the middle of an empty screen, with the same bar at the foot (its children).

type ReadAlongStatus = "loading" | "ready" | "playing" | "paused" | "finished" | "failed" | "none"
type ReadAlongPart = {
  id: string
  title: string
  // In seconds.
  duration?: number
  // False while the part has no recording.
  audio?: boolean
}
// A stretch of the recording, in seconds from its start.
type ReadAlongStretch = { at: number; to: number }
// portrait is the same face with no ground of its own: it fills the player's
// square of glass, corner to corner. Without one, the round face is used.
type ReadAlongTeacher = { id: string; name: string; face?: React.ReactNode; portrait?: React.ReactNode }

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`
const speeds = [0.85, 1, 1.15]

// Each layer blurs a little more, nearer the foot.
const veils = ["backdrop-blur-[1px] mask-t-from-60% mask-t-to-100%", "backdrop-blur-xs mask-t-from-45% mask-t-to-85%", "backdrop-blur-sm mask-t-from-30% mask-t-to-70%"]

const readAlongLabels = {
  player: "Player",
  play: "Play",
  pause: "Pause",
  loading: "Loading",
  playAgain: "Play again",
  tryAgain: "Try again",
  backTen: "Back 10 seconds",
  forwardTen: "Forward 10 seconds",
  place: "Place in the recording",
  part: "Part {n}",
  parts: "Parts",
  partsAndTeacher: "Parts and teacher",
  teacher: "Teacher",
  speed: "Speed",
  transcript: "Transcript",
  listen: "Just listen",
  close: "Back to the lesson",
  none: "No voice for this part yet",
  noVoice: "No voice yet",
  failed: "The voice did not load",
  back: "Back to the voice",
  next: "Next: {title}",
  start: "Listen with {name}",
  // Said to a screen reader when it changes.
  playing: "Playing",
  paused: "Paused",
}
type ReadAlongLabels = Partial<typeof readAlongLabels>

function TeacherFace({ teacher, className }: { teacher?: ReadAlongTeacher; className?: string }) {
  return (
    <Avatar aria-hidden="true" className={className}>
      {teacher?.face ?? <span className="flex size-full items-center justify-center rounded-full bg-muted text-[length:inherit] text-muted-foreground">{teacher?.name[0]}</span>}
    </Avatar>
  )
}

function Tip({ label, children }: { label: string; children: React.ReactElement<Record<string, unknown>> }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function Parts({ parts, part, noVoice, onPartChange }: { parts: ReadAlongPart[]; part: string; noVoice: string; onPartChange?: (id: string) => void }) {
  return (
    <ul className="flex flex-col">
      {parts.map((p, i) => {
        const on = p.id === part
        return (
          <li key={p.id}>
            <button
              type="button"
              aria-current={on || undefined}
              onClick={() => onPartChange?.(p.id)}
              className={cn("flex h-11 w-full items-center gap-3 rounded-lg px-3 text-start text-[length:var(--text-touch)] outline-none hover:bg-popover-accent focus-visible:ring-3 focus-visible:ring-ring/50 [@media(pointer:fine)]:h-9 [@media(pointer:fine)]:text-sm", on && "bg-popover-selected font-medium")}
            >
              <span className="w-4 text-muted-foreground tabular-nums">{i + 1}</span>
              <span className="min-w-0 flex-1 truncate">{p.title}</span>
              <span className="font-normal text-muted-foreground tabular-nums">{p.audio === false ? noVoice : p.duration ? time(p.duration) : null}</span>
              <CheckIcon className={cn("size-4", !on && "invisible")} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}

// The recording as one solid bar, filled up to the place in it. There is no
// dial: a press or a drag anywhere on the bar moves the place, and so do the
// arrow keys. The fill is the app's own paint, --player-paint, held a step off
// the bar's ground so a pale paint reads by Day and a deep one at Night. The
// thumb is there for the keyboard and a screen reader, unseen, as wide as the
// fill's round end, so that end stays under the finger.
function Track({ label, position, duration, disabled, onSeek }: { label: string; position: number; duration: number; disabled: boolean; onSeek?: (seconds: number) => void }) {
  // A drag is as fine as the bar allows; an arrow key is a second, so it shows.
  const move = (to: number, { reason }: SliderPrimitive.Root.ChangeEventDetails) => {
    const by = to - position
    onSeek?.(reason === "keyboard" && Math.abs(by) < 0.5 ? Math.min(duration, Math.max(0, position + (by < 0 ? -1 : 1))) : to)
  }
  return (
    <SliderPrimitive.Root className="min-w-0 flex-1 data-disabled:opacity-50" value={Math.min(position, duration)} max={duration || 1} step={0.1} largeStep={10} disabled={disabled} onValueChange={move} thumbAlignment="edge">
      <SliderPrimitive.Control className="flex h-11 w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-default">
        <SliderPrimitive.Track className="relative h-3.5 w-full rounded-full bg-nav-text/12 has-focus-visible:ring-3 has-focus-visible:ring-ring/50 dark:bg-background/70">
          <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full">
            <span
              className="player-fill absolute inset-y-0 start-0 rounded-full transition-colors duration-move"
              style={{ width: position && duration ? `calc(0.875rem + (100% - 0.875rem) * ${Math.min(1, position / duration)})` : 0 }}
            />
          </span>
          <SliderPrimitive.Thumb getAriaLabel={() => label} getAriaValueText={(_, value) => time(value)} className="size-3.5 opacity-0" />
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

// The pill over the bar: back to the voice, or on to the next part.
function Pill({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-full mb-2 flex justify-center px-5">
      <Button
        variant="outline"
        className="pointer-events-auto h-11 max-w-full animate-in rounded-nav border-transparent bg-nav px-4 text-[length:var(--text-touch)] text-nav-text shadow-nav backdrop-blur-xl backdrop-saturate-180 duration-quick fade-in hover:bg-nav-hover hover:text-nav-text motion-reduce:animate-none dark:border-transparent dark:bg-nav dark:hover:bg-nav-hover"
        onClick={onClick}
      >
        {children}
      </Button>
    </div>
  )
}

const fields = "input, textarea, select, [contenteditable=true], [role=textbox], [role=combobox], [role=listbox], [role=menu]"

function ReadAlongPlayer({
  status,
  position = 0,
  duration = 0,
  parts,
  part,
  teachers,
  teacher,
  speed = 1,
  sentences,
  turns,
  transcript = false,
  away,
  next,
  keys = true,
  onPlay,
  onPause,
  onSeek,
  onSkip,
  onPartChange,
  onTeacherChange,
  onSpeedChange,
  onTranscriptChange,
  onListen,
  onBack,
  onNext,
  labels: labelsProp,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onPlay" | "onPause"> & {
  status: ReadAlongStatus
  // In seconds.
  position?: number
  duration?: number
  parts: ReadAlongPart[]
  part: string
  // One or two. With one, there is nothing to pick.
  teachers: ReadAlongTeacher[]
  teacher: string
  speed?: number
  // Still accepted, so nothing breaks; the bar is solid and draws neither.
  sentences?: ReadAlongStretch[]
  turns?: ReadAlongStretch[]
  transcript?: boolean
  // The reader has scrolled off: where the voice is from there (Read Along's onAwayChange).
  away?: "up" | "down"
  // The part after this one, offered when this one is over.
  next?: string
  // Space, left and right, anywhere on the page.
  keys?: boolean
  onPlay?: () => void
  onPause?: () => void
  onSeek?: (seconds: number) => void
  onSkip?: (seconds: number) => void
  onPartChange?: (id: string) => void
  onTeacherChange?: (id: string) => void
  onSpeedChange?: (speed: number) => void
  // Left out, there is no transcript button.
  onTranscriptChange?: (on: boolean) => void
  // Opens Read Along Listen. Left out, there is no button for it.
  onListen?: () => void
  onBack?: () => void
  onNext?: () => void
  labels?: ReadAlongLabels
}) {
  // Taken out of props, so neither reaches the page.
  void [sentences, turns]
  const labels = { ...readAlongLabels, ...labelsProp }
  const root = React.useRef<HTMLDivElement>(null)
  const [open, setOpen] = React.useState<"sheet" | "parts">()
  const n = parts.findIndex((p) => p.id === part) + 1
  const title = parts[n - 1]?.title
  const reader = teachers.find((t) => t.id === teacher) ?? teachers[0]
  const dead = status === "loading" || status === "failed" || status === "none"
  const playing = status === "playing"
  const message = status === "failed" ? labels.failed : status === "none" ? labels.none : null
  const partName = labels.part.replace("{n}", String(n))
  const round = "h-11 w-(--size-player-cell) rounded-nav-place text-nav-text [&_svg]:size-5.5!"
  const narrow = "@max-player/player:gap-0 @max-player/player:px-0.5"
  const portrait = "h-13 items-end w-(--size-player-face) overflow-hidden rounded-nav p-0 @max-player/player:w-(--size-player-cell) [&_img]:size-full! [&_img]:object-cover [&_svg]:h-auto! [&_svg]:w-full!"
  const faceLabel = `${partName}, ${reader?.name}`

  const Play = { loading: Spinner, ready: PlayIcon, playing: PauseIcon, paused: PlayIcon, finished: RotateCwIcon, failed: RefreshCwIcon, none: PlayIcon }[status]
  const playLabel = { loading: labels.loading, ready: labels.play, playing: labels.pause, paused: labels.play, finished: labels.playAgain, failed: labels.tryAgain, none: labels.play }[status]
  const solid = Play === PlayIcon || Play === PauseIcon

  const onKey = React.useEffectEvent((event: KeyboardEvent) => {
    const from = event.target as HTMLElement
    if (!keys || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || dead) return
    // With the listening view open, its own bar answers.
    const view = document.querySelector("[data-slot=read-along-listen]")
    if (view && !view.contains(root.current)) return
    if (from.closest?.(fields)) return
    if (event.key === " " && !from.closest?.("button, a, summary, [role=button], [role=switch], [role=checkbox], [role=radio], [role=tab], [role=option]")) {
      event.preventDefault()
      if (playing) onPause?.()
      else onPlay?.()
    }
    if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && !from.closest?.("[role=slider], [role=radiogroup], [role=tablist], [role=toolbar], [role=grid], [data-slot=popover-content], [data-slot=sheet-content]")) {
      event.preventDefault()
      onSkip?.(event.key === "ArrowLeft" ? -10 : 10)
    }
  })
  React.useEffect(() => {
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  // What changed, in words; nothing on the first look.
  const spoken = `${message ?? { playing: labels.playing, paused: labels.paused, loading: labels.loading }[status as string] ?? ""}`
  const [first] = React.useState({ part, status })
  const [touched, setTouched] = React.useState(false)
  if (!touched && (first.part !== part || first.status !== status)) setTouched(true)

  const changePart = (id: string) => {
    setOpen(undefined)
    onPartChange?.(id)
  }
  const list = <Parts parts={parts} part={part} noVoice={labels.noVoice} onPartChange={changePart} />
  const teacherControl = (
    <div className="flex flex-col gap-2">
      <span className="text-sm text-muted-foreground">{labels.teacher}</span>
      {teachers.length > 1 ? (
        <SegmentedControl aria-label={labels.teacher} value={teacher} onValueChange={onTeacherChange} fullWidth className="h-11">
          {teachers.map((t) => (
            <SegmentedControlItem key={t.id} value={t.id} className="h-10 gap-2 px-3 text-[length:var(--text-touch)]">
              <TeacherFace teacher={t} className="size-6 text-xs" />
              {t.name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      ) : (
        <span className="flex h-11 items-center gap-2 text-[length:var(--text-touch)] font-medium"><TeacherFace teacher={reader} className="size-6 text-xs" />{reader?.name}</span>
      )}
    </div>
  )

  const speedControl = (
    <SegmentedControl aria-label={labels.speed} value={String(speed)} onValueChange={(value) => onSpeedChange?.(Number(value))} fullWidth className="h-11">
      {speeds.map((s) => (
        <SegmentedControlItem key={s} value={String(s)} className="h-10 px-2 text-[length:var(--text-touch)] tabular-nums">{s}×</SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
  const partsControl = (
    <div className="flex min-h-0 flex-col gap-1">
      <span className="text-sm text-muted-foreground">{labels.parts}</span>
      <div className="-mx-2 overflow-y-auto">{list}</div>
    </div>
  )

  return (
    <div
      ref={root}
      data-slot="read-along-player"
      data-status={status}
      role="group"
      aria-label={labels.player}
      className={cn(
        "@container/player pointer-events-none fixed inset-x-0 bottom-0 z-20 px-5 max-[22rem]:px-4 pb-[max(--spacing(4),var(--safe,env(safe-area-inset-bottom)))] sm:px-6 sm:pb-[calc(var(--safe,env(safe-area-inset-bottom))+--spacing(6))] in-data-[slot=read-along-listen]:static in-data-[slot=read-along-listen]:mx-auto in-data-[slot=read-along-listen]:w-full in-data-[slot=read-along-listen]:max-w-120",
        className
      )}
      {...props}
    >
      {away && playing ? (
        <Pill onClick={onBack}>
          {away === "up" ? <ArrowUpIcon /> : <ArrowDownIcon />}
          {labels.back}
        </Pill>
      ) : status === "finished" && next ? (
        <Pill onClick={onNext}>
          <span className="truncate">{labels.next.replace("{title}", next)}</span>
          <ArrowRightIcon data-icon="inline-end" />
        </Pill>
      ) : null}
      <span role="status" className="sr-only">{touched ? [`${partName}, ${title}`, spoken].filter(Boolean).join(". ") : ""}</span>

      {/* The page blurs and fades towards the foot, as it does under Glass Top. */}
      <span aria-hidden="true" className="absolute inset-x-0 -top-10 bottom-0 -z-10 in-data-[slot=read-along-listen]:hidden">
        {veils.map((veil) => <span key={veil} className={cn("absolute inset-0", veil)} />)}
        <span className="absolute inset-0 bg-linear-to-t from-background/90 from-20% to-transparent" />
      </span>
      <div className="mx-auto flex max-w-200 flex-wrap items-center justify-between gap-2 *:pointer-events-auto @max-player/player:gap-x-1 @2xl/player:flex-nowrap">
        <GlassBar className="h-11 w-full min-w-0 gap-3 px-4 py-0 text-sm text-nav-text/80 tabular-nums @2xl/player:order-2 @2xl/player:h-13 @2xl/player:w-auto @2xl/player:flex-1">
          {message ? (
            <span className="w-full text-center text-nav-text @2xl/player:text-start pointer-coarse:text-[length:var(--text-touch)]">{message}</span>
          ) : (
            <>
              <span className="min-w-8">{status === "loading" ? time(0) : time(position)}</span>
              <Track label={labels.place} position={status === "loading" ? 0 : position} duration={duration} disabled={dead} onSeek={onSeek} />
              <span className="min-w-8 text-end">{status === "loading" ? "" : time(duration)}</span>
            </>
          )}
        </GlassBar>

        {/* The teacher's face: which part, and who reads it. */}
        <GlassBar className={cn("shrink-0 @2xl/player:order-3", narrow, reader?.portrait && "p-0 @max-player/player:px-0")}>
          <Sheet open={open === "sheet"} onOpenChange={(on) => setOpen(on ? "sheet" : undefined)}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className={cn("h-11 w-(--size-player-cell) rounded-nav-place before:hidden hover:bg-nav-text/8 md:hidden", reader?.portrait && portrait)} aria-label={faceLabel} />}>{reader?.portrait ?? <TeacherFace teacher={reader} className="size-7 text-xs" />}</SheetTrigger>
            <SheetContent side="bottom" showCloseButton={false} className="max-h-4/5 gap-5 rounded-t-2xl px-4 pt-5 pb-[calc(var(--safe,env(safe-area-inset-bottom))+--spacing(2))]">
              <SheetTitle className="sr-only">{labels.partsAndTeacher}</SheetTitle>
              {teacherControl}
              {onListen && (
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-muted-foreground">{labels.speed}</span>
                  {speedControl}
                </div>
              )}
              {partsControl}
            </SheetContent>
          </Sheet>
          <Popover open={open === "parts"} onOpenChange={(on) => setOpen(on ? "parts" : undefined)}>
            <Tip label={faceLabel}><PopoverTrigger render={<Button variant="ghost" size="icon" className={cn("hidden h-11 w-(--size-player-cell) rounded-nav-place before:hidden hover:bg-nav-text/8 md:inline-flex", reader?.portrait && portrait)} aria-label={faceLabel} />}>{reader?.portrait ?? <TeacherFace teacher={reader} className="size-7 text-xs" />}</PopoverTrigger></Tip>
            <PopoverContent side="top" align="end" sideOffset={20} className="flex w-80 flex-col gap-4 p-4">
              {teacherControl}
              {onListen && (
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-muted-foreground">{labels.speed}</span>
                  {speedControl}
                </div>
              )}
              {partsControl}
            </PopoverContent>
          </Popover>
        </GlassBar>

        <GlassBar className={cn("shrink-0 @2xl/player:order-1", narrow)}>
          <Tip label={labels.backTen}><Button variant="ghost" size="icon" className={cn("before:hidden hover:bg-nav-text/8 hover:text-nav-text", round)} aria-label={labels.backTen} disabled={dead} onClick={() => onSkip?.(-10)}><BackTenIcon /></Button></Tip>
          <Button data-slot="read-along-play" size="icon" className="h-11 w-15 @max-player/player:w-(--size-player-cell) rounded-nav-place bg-nav-pill text-nav-ink shadow-thumb hover:bg-nav-pill/90 [&_svg]:size-5.5!" aria-label={playLabel} disabled={status === "none"} aria-disabled={status === "loading" || undefined} onClick={status === "loading" ? undefined : playing ? onPause : onPlay}><Play {...(solid ? { fill: "currentColor" } : {})} /></Button>
          <Tip label={labels.forwardTen}><Button variant="ghost" size="icon" className={cn("before:hidden hover:bg-nav-text/8 hover:text-nav-text", round)} aria-label={labels.forwardTen} disabled={dead} onClick={() => onSkip?.(10)}><ForwardTenIcon /></Button></Tip>
        </GlassBar>

        {/* One more: the transcript and the listening view, or the speed. */}
        <GlassBar className={cn("shrink-0 @2xl/player:order-4", narrow)}>
          {onTranscriptChange && (
            <Tip label={labels.transcript}><Toggle className={cn("p-0 before:hidden hover:bg-nav-text/8 hover:text-nav-text aria-pressed:bg-nav-text/12 aria-pressed:text-nav-text", round)} aria-label={labels.transcript} pressed={transcript} disabled={status === "none" || status === "failed"} onPressedChange={onTranscriptChange}><TranscriptIcon /></Toggle></Tip>
          )}
          {onListen ? (
            <Tip label={labels.listen}><Button variant="ghost" size="icon" className={cn("before:hidden hover:bg-nav-text/8 hover:text-nav-text", round)} aria-label={labels.listen} disabled={status === "none" || status === "failed"} onClick={onListen}><HeadphonesIcon /></Button></Tip>
          ) : (
            <Popover>
              <PopoverTrigger render={<Button variant="ghost" className="h-11 min-w-13 rounded-nav-place px-2 text-[length:var(--text-touch)] text-nav-text tabular-nums before:hidden hover:bg-nav-text/8 hover:text-nav-text" aria-label={`${labels.speed}, ${speed}×`} />}>{speed}×</PopoverTrigger>
              <PopoverContent side="top" align="end" sideOffset={20} className="p-2">{speedControl}</PopoverContent>
            </Popover>
          )}
        </GlassBar>
      </div>
    </div>
  )
}

function ReadAlongStart({
  teacher,
  note,
  status = "ready",
  started = false,
  onPlay,
  onPause,
  labels: labelsProp,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "onPlay" | "onPause"> & {
  teacher: ReadAlongTeacher
  // How long it is: "6 min".
  note?: React.ReactNode
  status?: ReadAlongStatus
  // The bar is on screen: this leaves, and the bar has the face and the focus.
  started?: boolean
  onPlay?: () => void
  onPause?: () => void
  labels?: ReadAlongLabels
}) {
  const labels = { ...readAlongLabels, ...labelsProp }
  const playing = status === "playing"
  const loading = status === "loading"
  const name = labels.start.replace("{name}", teacher.name)
  const pressed = React.useRef(false)
  React.useEffect(() => {
    if (started && pressed.current) document.querySelector<HTMLElement>("[data-slot=read-along-play]")?.focus({ preventScroll: true })
    pressed.current = false
  }, [started])
  if (started) return null
  return (
    <button
      type="button"
      data-slot="read-along-start"
      data-status={status}
      aria-disabled={loading || undefined}
      onClick={() => {
        if (loading) return
        pressed.current = true
        if (playing) onPause?.()
        else onPlay?.()
      }}
      className={cn("group/start -m-2 flex w-fit max-w-full items-center gap-4 rounded-full p-2 pe-6 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <span className="relative shrink-0">
        <TeacherFace teacher={teacher} className="size-16 text-[length:var(--text-section)]" />
        <span className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background transition-colors duration-quick group-hover/start:bg-primary-hover motion-reduce:transition-none">
          {loading ? <Spinner className="size-4" /> : playing ? <PauseIcon fill="currentColor" className="size-4" /> : <PlayIcon fill="currentColor" className="size-4" />}
        </span>
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-[length:var(--text-lead)] leading-6 font-medium text-foreground">{playing && <span className="sr-only">{labels.pause}. </span>}{name}</span>
        {note && <span className="text-[length:var(--text-copy)] leading-5 text-muted-foreground">{note}</span>}
      </span>
    </button>
  )
}

function ReadAlongListen({
  open,
  onOpenChange,
  status,
  teacher,
  title,
  turn,
  level,
  narrator,
  container,
  labels: labelsProp,
  className,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  status: ReadAlongStatus
  teacher: ReadAlongTeacher
  // The part being read.
  title: React.ReactNode
  // Your Turn, while it counts: the Narrator waits.
  turn?: React.ReactNode
  // How loud the voice is, 0 to 1, or a function that says so. Left out, the
  // Narrator keeps a cadence of its own.
  level?: number | (() => number)
  // How the Narrator looks: its finish, tone, size and drawing. A paint goes in
  // its style as --orb-1.
  narrator?: Omit<NarratorProps, "state" | "level">
  // Where it mounts: a box with a transform keeps it inside.
  container?: DialogPrimitive.Portal.Props["container"]
  labels?: ReadAlongLabels
  className?: string
  // The same Read-along Player, without onListen and onTranscriptChange.
  children: React.ReactNode
}) {
  const labels = { ...readAlongLabels, ...labelsProp }
  const stage = useStageTheme()
  const popup = React.useRef<HTMLDivElement>(null)
  const state = status !== "playing" ? "quiet" : turn ? "waiting" : "speaking"
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal container={container} className={withStageTheme(stage, undefined)}>
        <DialogPrimitive.Popup
          ref={popup}
          data-slot="read-along-listen"
          initialFocus={() => popup.current?.querySelector<HTMLElement>("[data-slot=read-along-play]") ?? true}
          className={cn("fixed inset-0 z-50 flex flex-col bg-background text-foreground transition-opacity duration-move ease-even outline-none data-ending-style:opacity-0 data-ending-style:duration-leave data-starting-style:opacity-0 motion-reduce:transition-none", className)}
        >
          <div className="flex justify-end p-3 md:p-4">
            <DialogPrimitive.Close render={<Button variant="ghost" size="icon" className="size-11 rounded-full before:hidden [&_svg]:size-5!" aria-label={labels.close} />}><XIcon /></DialogPrimitive.Close>
          </div>
          <div className="flex min-h-0 flex-1 flex-col items-center gap-8 overflow-y-auto px-5 *:shrink-0 before:flex-1 before:basis-10 after:flex-1">
            <Narrator {...narrator} state={state} level={level} />
            <div className="text-center">
              <DialogPrimitive.Title className="text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) font-medium">{title}</DialogPrimitive.Title>
              <span className="sr-only">{teacher.name}</span>
            </div>
            {/* Its height is kept, so the Narrator does not move when it comes. */}
            <div className="flex min-h-19 w-full max-w-120 flex-col">{turn}</div>
          </div>
          {children}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { ReadAlongPlayer, ReadAlongStart, ReadAlongListen, readAlongLabels, type ReadAlongStatus, type ReadAlongPart, type ReadAlongTeacher, type ReadAlongStretch }

"use client"

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"

import { StageThemeProvider } from "@/components/ui/stage-theme"
import type { AppShellAside } from "@/components/ui/app-shell"
import { entryOf, packOf } from "@/canvas"
import { asideParts } from "@/canvas/asides"
import type { BoardPage, BoardSection, Theme } from "@/canvas/board"
import { keyOf } from "@/canvas/keymap"
import { withOverrides } from "@/canvas/manifest"
import { measure, sectionGaps, type MathMark } from "@/canvas/math"
import { screenOf } from "@/canvas/screens"
import { isCanvasMessage, type Box, type FromFrame, type ToFrame } from "@/canvas/messages"

// A board's page, alone in its window. It draws what the board sends,
// reports where each section stands, hands its keys to the board, and lets
// the words marked with data-field be changed in place.

const say = (message: FromFrame) => window.parent?.postMessage(message, window.location.origin)

// One line of text: line breaks and runs of white space become one space.
const oneLine = (text: string) => text.replace(/\s+/g, " ").trim()

function Section({ section, look }: { section: BoardSection; look?: string }) {
  const entry = entryOf(section.blockId)
  if (!entry) return null
  const Block = entry.component as (props: { data?: object; look?: string }) => ReactNode
  const data = entry.editableFields.length ? withOverrides(entry.defaults, section.contentOverrides) : undefined
  return (
    <div data-canvas-section={section.id} data-canvas-block-id={entry.id}>
      <Block data={data} look={look ?? section.look} />
    </div>
  )
}

// The page's measures, drawn over it as a draughtsman would: hairlines
// with a tick at each end and a small figure beside them. The figure is
// cobalt where it is one of António's and its name is quiet beside it;
// what is on no rule is the one thing filled, in red.
const chip = "absolute flex scale-(--chip) items-baseline gap-1 rounded-sm px-1 text-xs whitespace-nowrap"
const good = "bg-background/85 text-cobalt"
const bad = "bg-destructive-subtle text-destructive-ink"
// A hairline holds one pixel on the screen however small the frame is drawn.
const hair = "calc(var(--chip) * 1px)"
const tick = "calc(var(--chip) * 6px)"

function Figure({ value, name }: { value: string | number; name?: string }) {
  return (
    <>
      <span className="font-mono tabular-nums">{value}</span>
      {name && <span className="text-muted-foreground">{name}</span>}
    </>
  )
}

function MathLayer({ marks, scale }: { marks: MathMark[]; scale: number }) {
  // Labels grow as the board shows the frame smaller, each from the
  // corner it hangs by, so they read at any zoom.
  return (
    <div data-canvas-math="" className="pointer-events-none absolute inset-0 z-50 overflow-hidden" style={{ "--chip": scale } as CSSProperties}>
      {marks.map((mark, i) => {
        // A width that repeats down the page is named once, on the first
        // section that has it, so its label never crowds the gap's.
        const before = mark.kind === "width" ? marks.slice(0, i).findLast((item) => item.kind === "width") : undefined
        const again = mark.kind === "width" && before?.kind === "width" && !mark.off && before.px === mark.px && before.name === mark.name
        if (mark.kind === "gap") {
          const ink = mark.off ? "bg-destructive" : "bg-cobalt"
          const mid = (mark.left + mark.right) / 2
          return (
            <Fragment key={i}>
              <div className={cn("absolute -translate-x-1/2", ink)} style={{ top: mark.top, height: mark.bottom - mark.top, left: mid, width: hair }} />
              <div className={cn("absolute -translate-x-1/2", ink)} style={{ top: mark.top, left: mid, width: tick, height: hair }} />
              <div className={cn("absolute -translate-x-1/2 -translate-y-full", ink)} style={{ top: mark.bottom, left: mid, width: tick, height: hair }} />
              <div className={cn(chip, "origin-right -translate-x-full -translate-y-1/2", mark.off ? bad : good)} style={{ top: (mark.top + mark.bottom) / 2, left: mid - 6 }}>
                <Figure value={mark.px} name={mark.name ?? `not ${sectionGaps}`} />
              </div>
            </Fragment>
          )
        }
        if (mark.kind === "width") {
          const ink = mark.off ? "bg-destructive" : "bg-cobalt"
          return (
            <Fragment key={i}>
              <div className={cn("absolute -translate-y-1/2", ink)} style={{ top: mark.top, left: mark.left, width: mark.right - mark.left, height: hair }} />
              <div className={cn("absolute -translate-y-1/2", ink)} style={{ top: mark.top, left: mark.left, width: hair, height: tick }} />
              <div className={cn("absolute -translate-x-full -translate-y-1/2", ink)} style={{ top: mark.top, left: mark.right, width: hair, height: tick }} />
              {!again && (
                // On a narrow page the label hangs from the start of its line, where there is room for it.
                <div className={cn(chip, "-translate-y-full", mark.right - mark.left < 400 ? "origin-bottom-left" : "origin-bottom-right -translate-x-full", mark.off ? bad : good)} style={{ top: mark.top - 4, left: mark.right - mark.left < 400 ? mark.left : mark.right }}>
                  <Figure value={mark.px} name={mark.name ?? "not a width of the page"} />
                </div>
              )}
            </Fragment>
          )
        }
        if (mark.kind === "type") {
          const [value, ...name] = mark.label.split(" ")
          return (
            <div key={i} className={cn(chip, "origin-top-right -translate-x-full", good)} style={{ top: mark.top, left: mark.right - 4 }}>
              <Figure value={value} name={name.join(" ")} />
            </div>
          )
        }
        return (
          <Fragment key={i}>
            <div className="absolute rounded-sm outline outline-destructive" style={{ top: mark.top, left: mark.left, width: mark.width, height: mark.height, outlineWidth: hair }} />
            <div className={cn(chip, "origin-bottom-left -translate-y-full", bad)} style={{ top: mark.top - 2, left: mark.left }}>
              {mark.label}
            </div>
          </Fragment>
        )
      })}
    </div>
  )
}

function CanvasFrame() {
  const [theme, setTheme] = useState<Theme | null>(null)
  const [page, setPage] = useState<BoardPage | null>(null)
  const [only, setOnly] = useState<{ sectionId: string; look: string } | undefined>(undefined)
  const [math, setMath] = useState(false)
  const [marks, setMarks] = useState<MathMark[]>([])
  const [chipScale, setChipScale] = useState(1)
  // The page handed over to be used as built: the board takes only Escape.
  const trying = useRef(false)
  const [rest, setRest] = useState(0)
  const drawnOnce = useRef(false)
  // A section is drawn afresh after its words were changed in place, so
  // the page never holds on to text the browser rewrote.
  const [fresh, setFresh] = useState<Record<string, number>>({})
  const root = useRef<HTMLDivElement>(null)
  const editing = useRef<{ el: HTMLElement; was: string; stop: (keep: boolean) => void } | null>(null)

  useLayoutEffect(() => {
    // Words open for change: those under a point, or the element given.
    function edit(x: number, y: number, given?: HTMLElement | null) {
      editing.current?.stop(true)
      const el = given ?? (document.elementFromPoint(x, y) as HTMLElement | null)?.closest<HTMLElement>("[data-field]")
      const holder = el?.closest<HTMLElement>("[data-canvas-section]")
      const path = el?.dataset.field
      const sectionId = holder?.dataset.canvasSection
      if (!el || !path || !sectionId) return say({ type: "canvas-editing", on: false })
      const blockId = holder.dataset.canvasBlockId ?? ""
      const known = entryOf(blockId)?.editableFields.find((item) => item.path === path)
      if (!known || known.kind !== "text") return say({ type: "canvas-editing", on: false })
      const multiline = known.multiline === true
      const was = el.textContent ?? ""
      el.contentEditable = "plaintext-only"
      el.dataset.canvasEditing = ""
      el.focus()
      const at = given ? null : document.caretPositionFromPoint?.(x, y)
      if (at) window.getSelection()?.setPosition(at.offsetNode, at.offset)
      else if (given) window.getSelection()?.selectAllChildren(el)

      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault()
          stop(false)
        } else if (event.key === "Enter" && !multiline) {
          event.preventDefault()
          stop(true)
        }
      }
      const onBlur = () => stop(true)
      function stop(keep: boolean) {
        if (editing.current?.el !== el) return
        editing.current = null
        el!.removeEventListener("keydown", onKey)
        el!.removeEventListener("blur", onBlur)
        el!.removeAttribute("contenteditable")
        delete el!.dataset.canvasEditing
        const text = el!.textContent ?? ""
        const value = multiline ? text.replace(/\r\n?/g, "\n").trim() : oneLine(text)
        if (keep && value && value !== was) {
          setPage((current) =>
            current && {
              ...current,
              sections: current.sections.map((item) => (item.id === sectionId ? { ...item, contentOverrides: { ...item.contentOverrides, [path!]: value } } : item)),
            }
          )
          say({ type: "canvas-commit", sectionId: sectionId!, path: path!, value })
        }
        setFresh((current) => ({ ...current, [sectionId!]: (current[sectionId!] ?? 0) + 1 }))
        say({ type: "canvas-editing", on: false })
      }
      el.addEventListener("keydown", onKey)
      el.addEventListener("blur", onBlur)
      editing.current = { el, was, stop }
      say({ type: "canvas-editing", on: true })
    }

    const onMessage = (event: MessageEvent) => {
      // Only the board that holds this frame may speak to it.
      if (event.origin !== window.location.origin || event.source !== window.parent || !isCanvasMessage(event.data)) return
      const message = event.data as ToFrame
      if (message.type === "canvas-render") {
        // Words still open are kept before the page is drawn again, so
        // they are never left behind on a page that has moved on.
        editing.current?.stop(true)
        drawnOnce.current = true
        // A page handed back returns to rest: what was left open in it closes.
        if (trying.current && message.try !== true) setRest((count) => count + 1)
        trying.current = message.try === true
        setTheme(message.theme)
        setPage(message.page)
        setOnly(message.only)
        setMath(message.math === true)
        if (message.math !== true) setMarks([])
      } else if (message.type === "canvas-zoom") setChipScale(Math.min(4, Math.max(1, 0.8 / message.zoom)))
      else if (message.type === "canvas-edit-at") edit(message.x, message.y)
      else if (message.type === "canvas-edit-in") {
        const holder = [...document.querySelectorAll<HTMLElement>("[data-canvas-section]")].find((item) => item.dataset.canvasSection === message.sectionId)
        const known = entryOf(holder?.dataset.canvasBlockId ?? "")?.editableFields
        const first = [...(holder?.querySelectorAll<HTMLElement>("[data-field]") ?? [])].find((item) => known?.some((field) => field.kind === "text" && field.path === item.dataset.field))
        if (first) edit(0, 0, first)
        else say({ type: "canvas-editing", on: false })
      } else if (message.type === "canvas-edit-stop") editing.current?.stop(true)
    }
    // A frame never leaves its address: a link or a form inside the page is
    // shown, not followed.
    const stay = (event: Event) => {
      if (event.type === "submit" || (event.target as HTMLElement | null)?.closest?.("a[href]")) event.preventDefault()
    }
    const onKey = (event: KeyboardEvent) => {
      const key = keyOf(event)
      if (trying.current && key.key !== "Escape") return
      // Escape closes what the page has open before it hands the page back.
      if (trying.current && document.querySelector('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]')) return
      if (key.meta && key.key.toLowerCase() === "k") event.preventDefault()
      say({ type: "canvas-key", key })
    }
    const onWheel = (event: WheelEvent) => {
      // A page being tried scrolls as it would in an app.
      if (trying.current && !event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      say({ type: "canvas-wheel", dx: event.deltaX, dy: event.deltaY, zoom: event.ctrlKey || event.metaKey, x: event.clientX, y: event.clientY })
    }
    window.addEventListener("message", onMessage)
    document.addEventListener("click", stay, true)
    document.addEventListener("submit", stay, true)
    window.addEventListener("keydown", onKey, true)
    window.addEventListener("wheel", onWheel, { passive: false })
    say({ type: "canvas-ready" })
    // Said again until the board answers with a page, in case the board
    // was not yet listening the first time.
    let asked = 0
    const again = window.setInterval(() => {
      if (drawnOnce.current || ++asked > 20) window.clearInterval(again)
      else say({ type: "canvas-ready" })
    }, 300)
    return () => {
      window.clearInterval(again)
      window.removeEventListener("message", onMessage)
      document.removeEventListener("click", stay, true)
      document.removeEventListener("submit", stay, true)
      window.removeEventListener("keydown", onKey, true)
      window.removeEventListener("wheel", onWheel)
    }
  }, [])

  // Where the sections stand, told to the board whenever the page changes
  // shape: a section that breaks out of the column is as wide as its
  // widest part.
  useEffect(() => {
    const el = root.current
    if (!el) return
    let asked = 0
    const report = () => {
      cancelAnimationFrame(asked)
      asked = requestAnimationFrame(() => {
        const sections: Box[] = [...el.querySelectorAll<HTMLElement>("[data-canvas-section]")].map((holder) => {
          const parts = [holder, ...holder.querySelectorAll<HTMLElement>('[class*="-mx-"]')].map((part) => part.getBoundingClientRect())
          return {
            id: holder.dataset.canvasSection ?? "",
            top: Math.min(...parts.map((box) => box.top)) + window.scrollY,
            bottom: Math.max(...parts.map((box) => box.bottom)) + window.scrollY,
            left: Math.min(...parts.map((box) => box.left)),
            right: Math.max(...parts.map((box) => box.right)),
          }
        })
        document.documentElement.style.background = getComputedStyle(el).backgroundColor
        say({ type: "canvas-layout", height: Math.ceil(el.getBoundingClientRect().height), sections })
      })
    }
    const watch = new ResizeObserver(report)
    watch.observe(el)
    for (const holder of el.querySelectorAll("[data-canvas-section]")) watch.observe(holder)
    report()
    return () => {
      watch.disconnect()
      cancelAnimationFrame(asked)
    }
  }, [page, only, theme, fresh])

  // Show the math: the page measured once it has settled, and again
  // whenever it changes shape.
  const kind = page?.kind
  useEffect(() => {
    const el = root.current
    if (!el || !math || !kind) return
    let asked = 0
    let live = true
    const run = () => {
      if (!live) return
      cancelAnimationFrame(asked)
      asked = requestAnimationFrame(() => {
        const found = measure(el, kind, chipScale)
        setMarks(found.marks)
        say({ type: "canvas-math", tally: found.tally })
      })
    }
    const watch = new ResizeObserver(run)
    watch.observe(el)
    document.fonts.ready.then(run)
    run()
    return () => {
      live = false
      watch.disconnect()
      cancelAnimationFrame(asked)
    }
  }, [math, kind, page, only, theme, fresh, chipScale])

  if (!page || !theme) return null
  const layer = math ? <MathLayer marks={marks} scale={chipScale} /> : null
  const stage = theme === "night" ? "dark" : "light"

  // An app page is one screen filling the window, as it fills an app's.
  if (page.kind === "app") {
    const Screen = screenOf(page.screen)?.component
    // The aside the board docks: its own where the page names none.
    const part = asideParts.find(({ key }) => key === page.aside)
    const aside: AppShellAside | null | undefined =
      page.aside === "none" ? null : part ? { title: part.label, closable: true, width: page.asideWidth as AppShellAside["width"], children: part.content() } : undefined
    return (
      <div ref={root} className={cn("relative h-svh bg-background text-foreground", stage)}>
        <StageThemeProvider theme={stage}>{Screen ? <Screen key={`${page.screen}:${page.aside}:${page.asideWidth}:${rest}`} state={page.state} aside={aside} /> : null}</StageThemeProvider>
        {layer}
      </div>
    )
  }

  const pack = packOf(page.pack)
  if (!pack) return null

  let body: ReactNode
  if (only) {
    const section = page.sections.find(({ id }) => id === only.sectionId)
    body = <pack.Column>{section ? <Section section={section} look={only.look} /> : null}</pack.Column>
  } else {
    // Sections joined to the one above stand in one group with it.
    const groups: BoardSection[][] = []
    for (const section of page.sections) {
      if (section.spaceAbove === "joined" && groups.length) groups[groups.length - 1].push(section)
      else groups.push([section])
    }
    const Lead = pack.Lead ?? Fragment
    body = (
      <pack.Page>
        {groups.map((group, i) => {
          const parts = group.map((section) => <Section key={`${section.id}:${fresh[section.id] ?? 0}`} section={section} />)
          const part = group.length > 1 ? <pack.Joined key={group[0].id}>{parts}</pack.Joined> : parts[0]
          return i === 0 ? <Lead key={group[0].id}>{part}</Lead> : part
        })}
      </pack.Page>
    )
  }

  return (
    <div ref={root} className={cn("relative bg-background text-foreground", stage)}>
      <StageThemeProvider theme={stage}>{body}</StageThemeProvider>
      {layer}
    </div>
  )
}

export { CanvasFrame }

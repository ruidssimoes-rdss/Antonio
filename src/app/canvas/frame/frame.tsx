"use client"

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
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

// The page's measures, drawn over it: cobalt where a number is one of
// António's, red where it is on no rule.
const chip = "absolute rounded-sm px-1 text-xs whitespace-nowrap"
const good = "bg-cobalt-subtle text-cobalt"
const bad = "bg-destructive-subtle text-destructive-ink"

function MathLayer({ marks }: { marks: MathMark[] }) {
  return (
    <div data-canvas-math="" className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {marks.map((mark, i) => {
        if (mark.kind === "gap")
          return (
            <Fragment key={i}>
              <div className={cn("absolute opacity-60", mark.off ? "bg-destructive-subtle" : "bg-cobalt-subtle")} style={{ top: mark.top, height: mark.bottom - mark.top, left: mark.left, width: mark.right - mark.left }} />
              <div className={cn("absolute w-px", mark.off ? "bg-destructive" : "bg-cobalt")} style={{ top: mark.top, height: mark.bottom - mark.top, left: (mark.left + mark.right) / 2 }} />
              <div className={cn(chip, "-translate-y-1/2", mark.off ? bad : good)} style={{ top: (mark.top + mark.bottom) / 2, left: (mark.left + mark.right) / 2 + 8 }}>
                {mark.px}
                {mark.name ? ` ${mark.name}` : `: not ${sectionGaps}`}
              </div>
            </Fragment>
          )
        if (mark.kind === "width")
          return (
            <Fragment key={i}>
              <div className={cn("absolute h-px", mark.off ? "bg-destructive" : "bg-cobalt")} style={{ top: mark.top, left: mark.left, width: mark.right - mark.left }} />
              <div className={cn("absolute h-2 w-px", mark.off ? "bg-destructive" : "bg-cobalt")} style={{ top: mark.top - 4, left: mark.left }} />
              <div className={cn("absolute h-2 w-px", mark.off ? "bg-destructive" : "bg-cobalt")} style={{ top: mark.top - 4, left: mark.right - 1 }} />
              <div className={cn(chip, "-translate-x-full -translate-y-full", mark.off ? bad : good)} style={{ top: mark.top - 4, left: mark.right }}>
                {mark.px}
                {mark.name ? ` ${mark.name}` : ": not a width of the page"}
              </div>
            </Fragment>
          )
        if (mark.kind === "type")
          return (
            <div key={i} className={cn(chip, "-translate-x-full", good)} style={{ top: mark.top, left: mark.right }}>
              {mark.label}
            </div>
          )
        return (
          <Fragment key={i}>
            <div className="absolute rounded-sm outline outline-destructive" style={{ top: mark.top, left: mark.left, width: mark.width, height: mark.height }} />
            <div className={cn(chip, "-translate-y-full", bad)} style={{ top: mark.top - 2, left: mark.left }}>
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
  // A section is drawn afresh after its words were changed in place, so
  // the page never holds on to text the browser rewrote.
  const [fresh, setFresh] = useState<Record<string, number>>({})
  const root = useRef<HTMLDivElement>(null)
  const editing = useRef<{ el: HTMLElement; was: string; stop: (keep: boolean) => void } | null>(null)

  useLayoutEffect(() => {
    function edit(x: number, y: number) {
      editing.current?.stop(true)
      const el = (document.elementFromPoint(x, y) as HTMLElement | null)?.closest<HTMLElement>("[data-field]")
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
      const at = document.caretPositionFromPoint?.(x, y)
      if (at) window.getSelection()?.setPosition(at.offsetNode, at.offset)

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
      if (event.origin !== window.location.origin || !isCanvasMessage(event.data)) return
      const message = event.data as ToFrame
      if (message.type === "canvas-render") {
        setTheme(message.theme)
        setPage(message.page)
        setOnly(message.only)
        setMath(message.math === true)
      } else if (message.type === "canvas-edit-at") edit(message.x, message.y)
      else if (message.type === "canvas-edit-stop") editing.current?.stop(true)
    }
    // A frame never leaves its address: a link or a form inside the page is
    // shown, not followed.
    const stay = (event: Event) => {
      if (event.type === "submit" || (event.target as HTMLElement | null)?.closest?.("a[href]")) event.preventDefault()
    }
    const onKey = (event: KeyboardEvent) => {
      const key = keyOf(event)
      if (key.meta && key.key.toLowerCase() === "k") event.preventDefault()
      say({ type: "canvas-key", key })
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      say({ type: "canvas-wheel", dx: event.deltaX, dy: event.deltaY, zoom: event.ctrlKey || event.metaKey, x: event.clientX, y: event.clientY })
    }
    window.addEventListener("message", onMessage)
    document.addEventListener("click", stay, true)
    document.addEventListener("submit", stay, true)
    window.addEventListener("keydown", onKey, true)
    window.addEventListener("wheel", onWheel, { passive: false })
    say({ type: "canvas-ready" })
    return () => {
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
    const run = () => {
      cancelAnimationFrame(asked)
      asked = requestAnimationFrame(() => {
        const found = measure(el, kind)
        setMarks(found.marks)
        say({ type: "canvas-math", tally: found.tally })
      })
    }
    const watch = new ResizeObserver(run)
    watch.observe(el)
    document.fonts.ready.then(run)
    run()
    return () => {
      watch.disconnect()
      cancelAnimationFrame(asked)
    }
  }, [math, kind, page, only, theme, fresh])

  if (!page || !theme) return null
  const layer = math ? <MathLayer marks={marks} /> : null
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
        <StageThemeProvider theme={stage}>{Screen ? <Screen key={`${page.screen}:${page.aside}:${page.asideWidth}`} state={page.state} aside={aside} /> : null}</StageThemeProvider>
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

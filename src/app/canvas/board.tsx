"use client"

import Link from "next/link"
import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactElement } from "react"
import { cn } from "cn"

import { AiSparkleFilledIcon, ArrowDownIcon, ArrowLeftIcon, ArrowUpIcon, CheckIcon, CopyIcon, HashIcon, LayersIcon, LinkIcon, MenuIcon, MonitorIcon, MoonIcon, MoreHorizontalIcon, PencilIcon, PlayIcon, PlusIcon, StopIcon, SunIcon, TrashIcon, ZoomInIcon, ZoomOutIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { entryOf, manifest, packOf, packs } from "@/canvas"
import { appPage, boardFromScreen, boardFromStarter, framesFor, newSection, nextPageId, parseBoard, serializeBoard, widthsOf, type Board as BoardData, type BoardFrame, type BoardPage, type BoardSection, type FrameWidth, type Theme } from "@/canvas/board"
import { pageCode } from "@/canvas/code"
import { commandOf, keyOf, type CanvasKey } from "@/canvas/keymap"
import { lookOf, readPath, type Spacing } from "@/canvas/manifest"
import type { MathTally } from "@/canvas/math"
import { isCanvasMessage, type Box, type FromFrame, type ToFrame } from "@/canvas/messages"
import { isLocal, keepPicture, showPicture } from "@/canvas/pictures"
import { screenOf, screens } from "@/canvas/screens"
import { carried, sharedBoard, shareLink } from "@/canvas/share"
import { handover, pickSheet } from "@/canvas/sheet"
import { version } from "../../../package.json"

// Canvas: a board for laying out pages with António's own blocks. Each
// frame is the real page in a window of its own at a true width (1920, 1440
// and a phone), so it answers its breakpoints as the live site does, in Day
// and in Night. Blocks come from the Block Manifest and snap between
// sections; a section's looks can be set side by side and one kept by its
// letter. The board is plain JSON, which an assistant can read and write.

const saved = "antonio-canvas-board"
const gap = 160
const heights: Record<number, number> = { 1920: 1080, 1440: 900, 1024: 768, 390: 844 }
// The keys, as the Keys list shows them.
const shortcuts = [
  ["⌘K", "Add a block or a screen"],
  ["C", "Compare looks or states"],
  ["A to F", "Keep one, while comparing"],
  ["M", "Show or hide the math"],
  ["⌘Z", "Undo"],
  ["⇧⌘Z", "Redo"],
  ["↑ ↓", "Choose the section above or below"],
  ["← →", "Choose in the frame beside"],
  ["↵", "Change the chosen section's words"],
  ["0", "Fit the board to the window"],
  ["⌫", "Remove what is chosen"],
  ["Esc", "Leave, or choose nothing"],
  ["Double click", "Change words in place"],
  ["Scroll, ⌘ scroll", "Move, zoom"],
] as const
const widthName = (width: number) => (width === 390 ? "Phone" : String(width))
const frameKey = ({ pageId, width, theme }: BoardFrame) => `${pageId}:${width}:${theme}`
// The board's mat is cloth: a tone under the page's own, lit from the top
// edge, with a fine grain woven over it, so a Day frame and a Night one
// both stand off it. The tool's bars are another material again: frosted,
// lifted by the paper shadow in Day and by their lighter fill in Night.
const mat =
  "isolate bg-[radial-gradient(130%_100%_at_50%_0%,color-mix(in_oklab,var(--background),var(--foreground)_3%),color-mix(in_oklab,var(--background),var(--foreground)_10%))] dark:bg-[radial-gradient(130%_100%_at_50%_0%,color-mix(in_oklab,var(--background),var(--foreground)_6%),color-mix(in_oklab,var(--background),black_20%))]"
const weave =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
// The grain: the theme's cloth grain. It stays with the window, under
// everything on the mat.
const Grain = ({ pinned = false }: { pinned?: boolean }) => (
  <div
    aria-hidden
    className={cn("pointer-events-none inset-0 -z-10 opacity-(--cloth-grain-opacity) [mix-blend-mode:var(--cloth-grain-blend)]", pinned ? "fixed" : "absolute")}
    style={{ backgroundImage: weave }}
  />
)
// A picker inside a bar: no box of its own at rest, a quiet fill under the pointer.
const quiet = "border-transparent bg-transparent hover:bg-accent dark:bg-transparent dark:hover:bg-accent"
const chrome = "bg-popover/85 shadow-paper backdrop-blur-md"
// A click on the board takes the keys back from whatever button had them.
// Never from a dialog or a field: what opened a moment ago keeps the keys.
const release = () => {
  const el = document.activeElement
  if (el instanceof HTMLElement && el !== document.body && !el.closest('[role="dialog"], [role="alertdialog"], input, textarea')) el.blur()
}
// A bar's button pressed with the pointer lets go of the keys once it has
// done its work, so the arrows and Enter go back to the board. One reached
// with Tab keeps them, and so does one whose menu or list is open.
const settle = (event: ReactMouseEvent) => {
  const el = document.activeElement
  if (event.detail > 0 && el instanceof HTMLElement && el.closest('button, [role="radio"]') && !el.hasAttribute("aria-haspopup") && el.getAttribute("aria-expanded") !== "true") release()
}
// A menu closed with the pointer hands the keys back to the board; closed
// from the keyboard, the focus returns to its button as usual.
const toBoard = (closed: string) => {
  if (closed === "keyboard") return true
  requestAnimationFrame(release)
  return false
}
const post = (frame: HTMLIFrameElement | null | undefined, message: ToFrame) => frame?.contentWindow?.postMessage(message, window.location.origin)

type Layout = { height: number; sections: Box[] }
// sectionId is empty where a whole page is chosen, as an app page is.
type Selection = { pageId: string; sectionId: string; frame: string }
type View = { x: number; y: number; zoom: number }

// A page as its frames draw it: pictures kept in this browser turned into
// addresses the frame can show, and left out where this browser has none.
function drawn(page: BoardPage, pictures: Record<string, string | undefined>): BoardPage {
  return {
    ...page,
    sections: page.sections.map((section) => ({
      ...section,
      contentOverrides: Object.fromEntries(
        Object.entries(section.contentOverrides).flatMap(([path, value]) => (isLocal(value) ? (pictures[value] ? [[path, pictures[value]]] : []) : [[path, value]]))
      ),
    })),
  }
}

// Where a dragged section would land in a frame: before the first section
// whose middle is under the pointer.
const landing = (boxes: Box[], y: number) => boxes.filter((box) => (box.top + box.bottom) / 2 < y).length

// The line that marks a landing place, between the sections either side.
function lineAt(boxes: Box[], index: number) {
  if (!boxes.length) return 0
  if (index <= 0) return boxes[0].top - 16
  if (index >= boxes.length) return boxes[boxes.length - 1].bottom + 16
  return (boxes[index - 1].bottom + boxes[index].top) / 2
}

// A control shown as its icon alone says its name, and its key where it
// has one, when the pointer rests on it.
function Tip({ label, keys, side = "top", children }: { label: string; keys?: string; side?: "top" | "bottom"; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent side={side}>
        {label}
        {keys && <Kbd>{keys}</Kbd>}
      </TooltipContent>
    </Tooltip>
  )
}

// Undo and redo: the board with every board the work passed through,
// oldest first. A step back keeps the board it left, so it can be stepped
// forward again; the same board set again is no step at all.
type Log = { board: BoardData | null; past: BoardData[]; future: BoardData[] }
type Update = BoardData | null | ((current: BoardData | null) => BoardData | null)
type Step = { type: "set"; next: Update } | { type: "undo" } | { type: "redo" }
function stepped(log: Log, step: Step): Log {
  if (step.type !== "set") {
    const back = step.type === "undo"
    const from = back ? log.past : log.future
    const next = from[from.length - 1]
    if (!log.board || !next) return log
    return back ? { board: next, past: log.past.slice(0, -1), future: [...log.future, log.board] } : { board: next, past: [...log.past, log.board], future: log.future.slice(0, -1) }
  }
  const next = typeof step.next === "function" ? step.next(log.board) : step.next
  if (next === log.board || (next && log.board && serializeBoard(next) === serializeBoard(log.board))) return log
  return { board: next, past: log.board ? [...log.past.slice(-99), log.board] : log.past, future: [] }
}

// The window's width, for what is sized to it.
const onResize = (changed: () => void) => {
  window.addEventListener("resize", changed)
  return () => window.removeEventListener("resize", changed)
}

function FrameView({
  frame,
  page,
  x,
  zoom,
  layout,
  selected,
  active,
  editing,
  trying,
  whole,
  drop,
  register,
  onSelect,
  onEdit,
  onDrag,
  onDrop,
  onCancel,
  onInsert,
  onNote,
}: {
  frame: BoardFrame
  page: BoardPage
  x: number
  zoom: number
  layout?: Layout
  selected?: string
  active: boolean
  editing: boolean
  // The page is handed to the pointer, to be used as built.
  trying: boolean
  // The page is chosen whole (an app screen), not one of its sections.
  whole: boolean
  drop: number | null
  register: (key: string, el: HTMLIFrameElement | null) => void
  onSelect: (sectionId: string | null) => void
  onEdit: (x: number, y: number) => void
  onDrag: (sectionId: string, index: number | null) => void
  onDrop: () => void
  onCancel: () => void
  // Add a block under this section.
  onInsert: (sectionId: string) => void
  onNote: (sectionId: string) => void
}) {
  const key = frameKey(frame)
  const hold = useCallback((el: HTMLIFrameElement | null) => register(key, el), [register, key])
  const [hover, setHover] = useState<string | null>(null)
  const held = useRef<{ id: string; x: number; y: number; moved: boolean } | null>(null)
  const boxes = layout?.sections ?? []
  const height = Math.max(layout?.height ?? 0, heights[frame.width])

  const at = (event: ReactPointerEvent | React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect()
    return { x: (event.clientX - rect.left) / zoom, y: (event.clientY - rect.top) / zoom }
  }
  const under = (y: number) => boxes.find((box) => y >= box.top && y <= box.bottom)?.id ?? null
  const box = (id?: string | null) => boxes.find((item) => item.id === id)
  const chosen = box(selected)
  const lit = hover !== selected ? box(hover) : undefined
  // Only in the frame the pointer is over, or the one the choice was made in.
  const plus = hover !== null ? (lit ?? chosen) : active ? chosen : undefined

  return (
    // The frame's lift is the paper shadow on a sheet drawn against the
    // zoom, so it stands off the mat the same at any size. Only the page is clipped to the corners: notes
    // and the plus may reach past the frame's edge.
    <div className="absolute top-0 bg-background outline outline-border" style={{ left: x, width: frame.width, height, borderRadius: 10 / zoom, outlineWidth: 1 / zoom }}>
      <div aria-hidden className="pointer-events-none absolute top-0 left-0 -z-10 origin-top-left rounded-lg shadow-paper" style={{ width: frame.width * zoom, height: height * zoom, transform: `scale(${1 / zoom})` }} />
      <iframe
        ref={hold}
        src="/canvas/frame"
        title={`${page.name}, ${frame.width}, ${frame.theme}`}
        className={cn("block size-full border-0 bg-background", !editing && !trying && "pointer-events-none")}
        style={{ colorScheme: "normal", borderRadius: 10 / zoom }}
      />
      {/* The board's own layer over the frame: it picks, moves and opens
          sections, so the page inside never takes the pointer unless its
          words are being changed. */}
      <div
        className={cn("absolute inset-0", (editing || trying) && "pointer-events-none")}
        onPointerMove={(event) => {
          const point = at(event)
          const grip = held.current
          if (grip && (grip.moved || Math.hypot(event.clientX - grip.x, event.clientY - grip.y) > 6)) {
            grip.moved = true
            onDrag(grip.id, landing(boxes, point.y))
          } else
            setHover((was) => {
              // The strip under a section belongs to it too, so the plus on
              // its edge is never lost on the way there.
              const held = box(was)
              return under(point.y) ?? (held && point.y > held.bottom && point.y <= held.bottom + 8 + 10 / zoom ? was : null)
            })
        }}
        onPointerLeave={() => setHover(null)}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          const id = page.kind === "app" ? "" : under(at(event).y)
          onSelect(id)
          if (page.kind === "app") event.stopPropagation()
          else if (id) {
            event.stopPropagation()
            event.currentTarget.setPointerCapture(event.pointerId)
            held.current = { id, x: event.clientX, y: event.clientY, moved: false }
          }
        }}
        onPointerUp={(event) => {
          if (held.current?.moved) onDrop()
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
          held.current = null
        }}
        onPointerCancel={() => {
          // A drag the browser takes away leaves nothing behind.
          held.current = null
          onCancel()
        }}
        onDoubleClick={(event) => {
          const point = at(event)
          onEdit(point.x, point.y)
        }}
      >
        {lit && <div className="absolute rounded-sm outline outline-cobalt/50" style={{ left: lit.left - 8, top: lit.top - 8, width: lit.right - lit.left + 16, height: lit.bottom - lit.top + 16, outlineWidth: 1 / zoom }} />}
        {chosen && <div className="absolute rounded-sm outline outline-cobalt" style={{ left: chosen.left - 8, top: chosen.top - 8, width: chosen.right - chosen.left + 16, height: chosen.bottom - chosen.top + 16, outlineWidth: 1 / zoom }} />}
        {whole && <div className="absolute inset-0 outline outline-cobalt" style={{ outlineWidth: 1 / zoom }} />}
        {/* A section's note, in the margin beside it where there is one. */}
        {frame.width >= 1024 &&
          page.sections.map((section) => {
            const at = box(section.id)
            if (!section.note || !at) return null
            return (
              <button
                key={section.id}
                type="button"
                tabIndex={-1}
                aria-label="Change the note"
                className="absolute flex w-60 flex-col gap-1 rounded-lg border border-(--raised-edge) bg-card p-3 text-start hover:border-cobalt-border"
                style={{ left: at.right + 32, top: at.top }}
                onPointerDown={(event) => event.stopPropagation()}
                onPointerMove={(event) => event.stopPropagation()}
                onDoubleClick={(event) => event.stopPropagation()}
                onClick={() => onNote(section.id)}
              >
                <Text variant="muted">Note</Text>
                <Text variant="reading" className="whitespace-pre-line">{section.note}</Text>
              </button>
            )
          })}
        {/* On the lower edge of the section under the pointer, or the chosen
            one: a block added from here lands right below it. */}
        {plus && drop === null && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="Add a block here"
            className="absolute flex items-center justify-center rounded-full border-border bg-popover text-muted-foreground transition-colors duration-quick hover:border-cobalt hover:text-cobalt motion-reduce:transition-none"
            style={{ width: 20 / zoom, height: 20 / zoom, borderWidth: 1 / zoom, borderStyle: "solid", left: (plus.left + plus.right) / 2 - 10 / zoom, top: plus.bottom + 8 - 10 / zoom }}
            onPointerDown={(event) => event.stopPropagation()}
            onPointerMove={(event) => event.stopPropagation()}
            onDoubleClick={(event) => event.stopPropagation()}
            onClick={() => onInsert(plus.id)}
          >
            <PlusIcon style={{ width: 12 / zoom, height: 12 / zoom }} />
          </button>
        )}
        {drop !== null && boxes.length > 0 && <div className="absolute inset-x-0 bg-cobalt" style={{ top: lineAt(boxes, drop) - 1 / zoom, height: 2 / zoom }} />}
      </div>
    </div>
  )
}

// One look of a section, alone in the column, in a frame scaled to fit.
function LookFrame({ page, sectionId, look, width, theme, size }: { page: BoardPage; sectionId?: string; look?: string; width: number; theme: Theme; size: number }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const [ready, setReady] = useState(false)
  const whole = page.kind === "app"
  const [tall, setHeight] = useState(480)
  const height = whole ? heights[width] : tall
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== ref.current?.contentWindow || !isCanvasMessage(event.data)) return
      const message = event.data as FromFrame
      if (message.type === "canvas-ready") setReady(true)
      else if (message.type === "canvas-layout") setHeight(message.height)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])
  useEffect(() => {
    if (ready) post(ref.current, { type: "canvas-render", page, theme, only: sectionId && look ? { sectionId, look } : undefined })
  }, [ready, page, theme, sectionId, look])
  // A wide frame is cut to the column and its breakout, so the section
  // shows large; the frame itself keeps its true width.
  const cut = whole ? width : Math.min(width, 840)
  const scale = size / cut
  return (
    <div className="overflow-hidden" style={{ width: size, height: height * scale }}>
      <iframe ref={ref} src="/canvas/frame" title={look ?? page.state ?? page.name} className="pointer-events-none block origin-top-left border-0" style={{ width, height, transform: `translateX(${((cut - width) / 2) * scale}px) scale(${scale})` }} />
    </div>
  )
}

// The widths a board can show, each one ticked while it is on show.
function WidthItem({ width, on, onToggle }: { width: FrameWidth; on: boolean; onToggle: (width: FrameWidth) => void }) {
  return (
    <DropdownMenuItem role="menuitemcheckbox" aria-checked={on} aria-label={`Show ${width === 390 ? "the phone" : width}`} closeOnClick={false} onClick={() => onToggle(width)}>
      <span className="font-mono tabular-nums">{widthName(width)}</span>
      {on && <CheckIcon className="ms-auto" />}
    </DropdownMenuItem>
  )
}

function WidthItems({ board, onToggle }: { board: BoardData; onToggle: (width: FrameWidth) => void }) {
  return ([1920, 1440, 1024, 390] as FrameWidth[])
    .filter((width) => board.pages.some(({ kind }) => widthsOf[kind].includes(width)))
    .map((width) => (
      <WidthItem key={width} width={width} on={board.frames.some((frame) => frame.width === width)} onToggle={onToggle} />
    ))
}

function Board() {
  const [{ board, past, future }, dispatch] = useReducer(stepped, { board: null, past: [], future: [] })
  const setBoard = useCallback((next: Update) => dispatch({ type: "set", next }), [])
  const [started, setStarted] = useState(false)
  // What just happened, in words: shown for a moment and read out.
  const [notice, setNotice] = useState<string | null>(null)
  const noticeTimer = useRef(0)
  const tell = (text: string, ms = 2500) => {
    window.clearTimeout(noticeTimer.current)
    setNotice(text)
    noticeTimer.current = window.setTimeout(() => setNotice(null), ms)
  }
  // The frame handed to the pointer, to use its page as built.
  const [trying, setTrying] = useState<string | null>(null)
  const [view, setView] = useState<View>({ x: 48, y: 120, zoom: 0.25 })
  const [layouts, setLayouts] = useState<Record<string, Layout>>({})
  const [ready, setReady] = useState<Record<string, boolean>>({})
  const [selection, setSelection] = useState<Selection | null>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [drag, setDrag] = useState<{ pageId: string; sectionId: string; index: number | null } | null>(null)
  const [adding, setAdding] = useState(false)
  const [comparing, setComparing] = useState(false)
  // Show the math: each frame draws its measures and sends its tally.
  const [math, setMath] = useState(false)
  const [tallies, setTallies] = useState<Record<string, MathTally>>({})
  const [compare, setCompare] = useState<{ width: 1440 | 1024 | 390; theme: Theme }>({ width: 1440, theme: "day" })
  const [starting, setStarting] = useState(false)
  const [loading, setLoading] = useState(false)
  // A name being changed: a page's, or the board's where pageId is empty.
  const [naming, setNaming] = useState<{ pageId: string; text: string } | null>(null)
  const [keys, setKeys] = useState(false)
  // The note being written: on a section, or on a whole page.
  const [noting, setNoting] = useState<{ pageId: string; sectionId: string; text: string } | null>(null)
  const [pasted, setPasted] = useState("")
  const [problems, setProblems] = useState<string[]>([])
  const [copied, setCopied] = useState<"board" | "link" | "sheet" | "handover" | "code" | "large" | null>(null)
  const copiedTimer = useRef(0)
  const boardFile = useRef<HTMLInputElement>(null)
  const [pictures, setPictures] = useState<Record<string, string | undefined>>({})
  const frames = useRef<Record<string, HTMLIFrameElement | null>>({})
  const area = useRef<HTMLDivElement>(null)
  const file = useRef<HTMLInputElement>(null)
  const fitted = useRef(false)
  const [barWidth, setBarWidth] = useState(0)
  const bar = useRef<HTMLDivElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const windowWidth = useSyncExternalStore(onResize, () => window.innerWidth, () => 1440)

  // The board last worked on in this browser, or the picker of pages to
  // start from: a board is never blank.
  useEffect(() => {
    let live = true
    // A board in the link wins; then the one kept in this browser.
    const had = carried(window.location.hash) !== undefined
    sharedBoard(window.location.hash).then((shared) => {
      if (!live) return
      const linked = shared ? parseBoard(shared, manifest, packs, screens) : null
      const kept = window.localStorage.getItem(saved)
      const parsed = linked?.ok ? linked : kept ? parseBoard(kept, manifest, packs, screens) : null
      if (parsed?.ok) setBoard(parsed.board)
      else setStarting(true)
      // A link is read once, then leaves the address, whether it held up
      // or not; one that did not is said so and never passed over.
      if (had) window.history.replaceState(null, "", window.location.pathname + window.location.search)
      if (had && !linked?.ok) setNotice(`The board in the link could not be read: the link is cut short or damaged.${parsed?.ok ? " This is the board last open here." : ""}`)
      setStarted(true)
    })
    return () => {
      live = false
    }
  }, [setBoard])
  // The board is kept in this browser a moment after it changes, not on
  // every keystroke, and at once when the page is left.
  const unsaved = useRef<BoardData | null>(null)
  useEffect(() => {
    if (board) unsaved.current = board
  }, [board])
  useEffect(() => {
    const write = () => {
      const next = unsaved.current
      unsaved.current = null
      try {
        if (next) window.localStorage.setItem(saved, serializeBoard(next))
      } catch {
        // A full or closed store leaves the board on screen, unkept.
      }
    }
    const timer = window.setInterval(write, 250)
    window.addEventListener("pagehide", write)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("pagehide", write)
      write()
    }
  }, [])

  // Pictures the board names from this browser's own store.
  useEffect(() => {
    const wanted = (board?.pages ?? []).flatMap((page) => page.sections.flatMap((section) => Object.values(section.contentOverrides).filter(isLocal)))
    const missing = [...new Set(wanted)].filter((value) => !(value in pictures))
    if (!missing.length) return
    let live = true
    Promise.all(missing.map(async (value) => [value, await showPicture(value)] as const)).then((found) => {
      if (live) setPictures((current) => ({ ...current, ...Object.fromEntries(found) }))
    })
    return () => {
      live = false
    }
  }, [board, pictures])

  // The addresses made for kept pictures are let go with the board.
  const made = useRef(pictures)
  useEffect(() => {
    made.current = pictures
  }, [pictures])
  useEffect(
    () => () => {
      for (const address of Object.values(made.current)) if (address) URL.revokeObjectURL(address)
    },
    []
  )

  // Sets the board's frames. A frame that goes takes what it last said
  // with it, so one that comes back starts clean and never shows boxes
  // from before.
  const prune = () => {
    setEditing(null)
    setTrying(null)
    setDrag(null)
  }
  const show = (next: BoardData, refit = true) => {
    prune()
    setBoard(next)
    if (refit) fitted.current = false
  }

  // A step back or forward through the board's changes.
  const step = (back: boolean) => {
    const next = back ? past[past.length - 1] : future[future.length - 1]
    if (!next) return tell(back ? "Nothing to undo" : "Nothing to redo")
    prune()
    setSelection(null)
    dispatch({ type: back ? "undo" : "redo" })
    tell(back ? "Undone" : "Redone", 1200)
  }

  const page = (id: string) => board?.pages.find((item) => item.id === id)
  const chosenPage = selection ? page(selection.pageId) : undefined
  const chosen = chosenPage?.sections.find(({ id }) => id === selection?.sectionId)
  const chosenEntry = chosen && entryOf(chosen.blockId)
  const chosenScreen = chosenPage?.kind === "app" ? screenOf(chosenPage.screen) : undefined
  const themes: "day" | "night" | "both" = !board ? "day" : board.frames.every(({ theme }) => theme === "day") ? "day" : board.frames.every(({ theme }) => theme === "night") ? "night" : "both"

  // Frames in a row per page, left to right.
  const placed = useMemo(() => {
    const list = board?.frames ?? []
    // A wider gap where one page's frames end and the next page's begin.
    return list.map((frame, i) => ({
      frame,
      key: frameKey(frame),
      x: list.slice(0, i).reduce((sum, before, n) => sum + before.width + (list[n + 1].pageId === before.pageId ? gap : gap * 3), 0),
    }))
  }, [board?.frames])
  const span = placed.length ? placed[placed.length - 1].x + placed[placed.length - 1].frame.width : 0

  const fit = useCallback(() => {
    const el = area.current
    if (!el || !span) return
    const zoom = Math.min(1, (el.clientWidth - 96) / span)
    setView({ x: (el.clientWidth - span * zoom) / 2, y: 136, zoom })
  }, [span])
  useEffect(() => {
    if (!fitted.current && span) {
      fitted.current = true
      // Fits the board to the window once its frames are known.
      fit()
    }
  }, [span, fit])

  const change = useCallback(
    (pageId: string, next: (sections: BoardSection[], page: BoardPage) => BoardSection[]) => {
      setBoard((current) => current && { ...current, pages: current.pages.map((item) => (item.id === pageId ? { ...item, sections: next(item.sections, item) } : item)) })
    },
    [setBoard]
  )
  const patch = useCallback(
    (pageId: string, sectionId: string, next: Partial<BoardSection>) => change(pageId, (sections) => sections.map((item) => (item.id === sectionId ? { ...item, ...next } : item))),
    [change]
  )

  // Each frame draws its page whenever the page or its theme changes.
  useEffect(() => {
    for (const { frame, key } of placed) {
      const shown = board?.pages.find(({ id }) => id === frame.pageId)
      if (ready[key] && shown) post(frames.current[key], { type: "canvas-render", page: drawn(shown, pictures), theme: frame.theme, math, try: trying === key })
    }
  }, [board, placed, ready, pictures, math, trying])
  // With the math showing, each frame hears how small it is drawn, a
  // moment after the zoom settles, so its labels stay readable.
  useEffect(() => {
    if (!math) return
    const timer = window.setTimeout(() => {
      for (const { key } of placed) if (ready[key]) post(frames.current[key], { type: "canvas-zoom", zoom: view.zoom })
    }, 150)
    return () => window.clearTimeout(timer)
  }, [math, placed, ready, view.zoom])

  // The widths on show, for each kind of page that has frames.
  const themeList: Theme[] = themes === "both" ? ["day", "night"] : [themes]
  const widthsShown = () => {
    const of = (kind: BoardPage["kind"]) => {
      const list = (board?.frames ?? []).filter(({ pageId }) => page(pageId)?.kind === kind).map(({ width }) => width)
      return list.length ? [...new Set(list)] : undefined
    }
    return { site: of("site"), app: of("app") }
  }
  const toggleWidth = (width: FrameWidth) => {
    if (!board) return
    const now = widthsShown()
    const next: Partial<Record<BoardPage["kind"], FrameWidth[]>> = {}
    for (const kind of ["site", "app"] as const) {
      const current = now[kind] ?? widthsOf[kind]
      next[kind] = !widthsOf[kind].includes(width) ? current : current.includes(width) ? current.filter((item) => item !== width) : [...current, width]
      if (now[kind] && next[kind].length === 0) return tell("A page keeps at least one width")
    }
    show({ ...board, frames: framesFor(board.pages, themeList, next) })
  }

  const add = (
    (blockId: string) => {
      const entry = entryOf(blockId)
      const target = chosenPage?.kind === "site" ? chosenPage : board?.pages.find(({ kind }) => kind === "site")
      if (!entry || !target) return
      const section = newSection(target, entry)
      change(target.id, (sections) => {
        const after = sections.findIndex(({ id }) => id === selection?.sectionId)
        const at = after < 0 ? sections.length : after + 1
        return [...sections.slice(0, at), { ...section, spaceAbove: at === 0 ? "section" : section.spaceAbove }, ...sections.slice(at)]
      })
      // The bar stays in the frame the choice was made in, when that frame
      // shows this page; otherwise it goes to the page's first frame.
      setSelection({ pageId: target.id, sectionId: section.id, frame: selection?.pageId === target.id ? selection.frame : frameKey(board!.frames.find(({ pageId }) => pageId === target.id) ?? board!.frames[0]) })
      setAdding(false)
    }
  )
  // A screen comes onto the board as a page of its own, beside the others.
  const addScreen = (screenId: string) => {
    const screen = screenOf(screenId)
    if (!board || !screen) return
    const page = appPage(nextPageId(board, screen.id), screen)
    show({ ...board, pages: [...board.pages, page], frames: [...board.frames, ...framesFor([page], themeList, widthsShown())] })
    setAdding(false)
  }
  const move = (by: number) => {
    if (!selection) return
    change(selection.pageId, (sections) => {
      const from = sections.findIndex(({ id }) => id === selection.sectionId)
      const to = from + by
      if (from < 0 || to < 0 || to >= sections.length) return sections
      const next = [...sections]
      next.splice(to, 0, ...next.splice(from, 1))
      return next
    })
  }
  const duplicate = () => {
    if (!selection || !chosen || !chosenEntry) return
    change(selection.pageId, (sections, current) => {
      const copy = { ...chosen, id: newSection(current, chosenEntry).id, contentOverrides: { ...chosen.contentOverrides } }
      const at = sections.findIndex(({ id }) => id === chosen.id) + 1
      return [...sections.slice(0, at), copy, ...sections.slice(at)]
    })
  }
  const remove = () => {
    if (!selection) return
    if (selection.sectionId) change(selection.pageId, (sections) => sections.filter(({ id }) => id !== selection.sectionId))
    else if (board && board.pages.length > 1) show({ ...board, pages: board.pages.filter(({ id }) => id !== selection.pageId), frames: board.frames.filter(({ pageId }) => pageId !== selection.pageId) })
    else return
    setSelection(null)
  }
  // A page set beside itself as an alternative: the two take letters, so
  // one can be picked by its letter.
  const duplicatePage = () => {
    if (!board || !chosenPage) return
    const used = new Set(board.pages.map(({ letter }) => letter))
    const letters = ["A", "B", "C", "D"] as const
    const own = chosenPage.letter ?? letters.find((letter) => !used.has(letter))
    if (own) used.add(own)
    const copy: BoardPage = { ...chosenPage, id: nextPageId(board, chosenPage.id), letter: letters.find((letter) => !used.has(letter)), sections: chosenPage.sections.map((section) => ({ ...section, contentOverrides: { ...section.contentOverrides } })) }
    if (!copy.letter) delete copy.letter
    const at = board.pages.findIndex(({ id }) => id === chosenPage.id) + 1
    const pages = [...board.pages.slice(0, at).map((item) => (item.id === chosenPage.id && own ? { ...item, letter: own } : item)), copy, ...board.pages.slice(at)]
    const ownFrames = board.frames.filter(({ pageId }) => pageId === chosenPage.id)
    const last = board.frames.lastIndexOf(ownFrames[ownFrames.length - 1]) + 1
    show({ ...board, pages, frames: [...board.frames.slice(0, last), ...ownFrames.map((frame) => ({ ...frame, pageId: copy.id })), ...board.frames.slice(last)] })
    setSelection(null)
  }
  const removePage = () => {
    if (!board || !chosenPage || board.pages.length < 2) return
    show({ ...board, pages: board.pages.filter(({ id }) => id !== chosenPage.id), frames: board.frames.filter(({ pageId }) => pageId !== chosenPage.id) })
    setSelection(null)
  }
  // One frame brought to the middle of the window, as large as fits.
  const focus = (key: string) => {
    const el = area.current
    const at = placed.find((item) => item.key === key)
    if (!el || !at) return
    const zoom = Math.min(1, (el.clientWidth - 96) / at.frame.width)
    setView({ zoom, x: (el.clientWidth - at.frame.width * zoom) / 2 - at.x * zoom, y: 136 })
  }
  const setPage = useCallback(
    (pageId: string, next: Partial<BoardPage>) => {
      setBoard((current) => current && { ...current, pages: current.pages.map((item) => (item.id === pageId ? { ...item, ...next } : item)) })
    },
    [setBoard]
  )
  // The choice moved by the keys: up and down a page's sections, or to the
  // frame beside. What is chosen is brought into the window.
  const choose = (frame: string, pageId: string, sectionId: string) => {
    setSelection({ pageId, sectionId, frame })
    if (trying !== frame) setTrying(null)
    const el = area.current
    const at = layouts[frame]?.sections.find(({ id }) => id === sectionId)
    const x = placed.find(({ key }) => key === frame)
    if (!el || !x) return
    setView((current) => {
      const top = current.y + (at?.top ?? 0) * current.zoom
      const left = current.x + x.x * current.zoom
      const right = left + x.frame.width * current.zoom
      return {
        ...current,
        y: top < 120 || top > el.clientHeight - 200 ? 160 - (at?.top ?? 0) * current.zoom : current.y,
        x: right < 120 || left > el.clientWidth - 120 ? 48 - x.x * current.zoom : current.x,
      }
    })
  }
  const along = (by: number) => {
    const frame = selection?.frame ?? placed[0]?.key
    const shown = page(placed.find(({ key }) => key === frame)?.frame.pageId ?? "")
    if (!frame || !shown) return
    if (shown.kind === "app" || !shown.sections.length) return choose(frame, shown.id, "")
    const from = shown.sections.findIndex(({ id }) => id === selection?.sectionId)
    const to = from < 0 || selection?.pageId !== shown.id ? 0 : Math.min(shown.sections.length - 1, Math.max(0, from + by))
    choose(frame, shown.id, shown.sections[to].id)
  }
  const across = (by: number) => {
    const from = placed.findIndex(({ key }) => key === selection?.frame)
    const to = placed[from < 0 ? 0 : Math.min(placed.length - 1, Math.max(0, from + by))]
    const shown = to && page(to.frame.pageId)
    if (!shown) return
    const same = shown.id === selection?.pageId
    choose(to.key, shown.id, shown.kind === "app" ? "" : same ? (selection?.sectionId ?? "") : (shown.sections[0]?.id ?? ""))
  }
  // What Compare sets side by side: a section's looks, or a screen's states.
  const choices = chosenScreen ? chosenScreen.states : (chosenEntry?.looks ?? [])
  const canCompare = choices.length > 1
  const keep = (
    (index: number) => {
      const choice = choices[index]
      if (!selection || !choice) return
      if (chosenScreen) setPage(selection.pageId, { state: choice.key })
      else patch(selection.pageId, selection.sectionId, { look: choice.key })
      setComparing(false)
    }
  )

  // One keymap for the board and its frames.
  const busy = adding || starting || loading || noting !== null || naming !== null || keys
  const run = (
    (key: CanvasKey) => {
      const command = commandOf(key, comparing)
      if (!command) return false
      if (command === "add") {
        // Words being changed in a frame are kept before the list opens.
        if (editing) post(frames.current[editing], { type: "canvas-edit-stop" })
        setAdding(true)
      } else if (busy) return false
      else if (command === "leave") {
        if (trying) setTrying(null)
        else if (comparing) setComparing(false)
        else setSelection(null)
      } else if (command === "up" || command === "down") along(command === "down" ? 1 : -1)
      else if (command === "left" || command === "right") across(command === "right" ? 1 : -1)
      else if (command === "edit") {
        if (!selection?.sectionId || editing) return false
        frames.current[selection.frame]?.contentWindow?.focus()
        post(frames.current[selection.frame], { type: "canvas-edit-in", sectionId: selection.sectionId })
      } else if (command === "compare" && canCompare) setComparing(true)
      else if (command === "math") setMath((on) => !on)
      else if (command === "undo") step(true)
      else if (command === "redo") step(false)
      else if (command === "fit") fit()
      else if (command === "keys") setKeys(true)
      else if (command === "remove") remove()
      else if (command.startsWith("pick-")) keep("abcdef".indexOf(command.slice(-1)))
      else return false
      return true
    }
  )
  // The listeners below stay put and always call the newest run.
  const latest = useRef(run)
  const zoomNow = useRef(view.zoom)
  useEffect(() => {
    latest.current = run
    zoomNow.current = view.zoom
  })
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (latest.current(keyOf(event))) event.preventDefault()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const pan = useCallback((dx: number, dy: number, zoom: boolean, x: number, y: number) => {
    setView((current) => {
      if (!zoom) return { ...current, x: current.x - dx, y: current.y - dy }
      const next = Math.min(1.5, Math.max(0.05, current.zoom * Math.exp(-dy * 0.01)))
      const ratio = next / current.zoom
      return { zoom: next, x: x - (x - current.x) * ratio, y: y - (y - current.y) * ratio }
    })
  }, [])

  // What the frames say: where their sections stand, the keys pressed in
  // them, the wheel turned over them and the words changed in them.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      // Only a window this board holds may speak to it: one of its frames,
      // or a frame set side by side to compare.
      const from = event.source as Window | null
      if (event.origin !== window.location.origin || !from || !("parent" in from) || from.parent !== window || !isCanvasMessage(event.data)) return
      const message = event.data as FromFrame
      // A key pressed in any frame, a compared one too, is the board's.
      if (message.type === "canvas-key") {
        latest.current(message.key)
        return
      }
      const key = Object.keys(frames.current).find((name) => frames.current[name]?.contentWindow === event.source)
      if (!key) return
      if (message.type === "canvas-ready") setReady((current) => (current[key] ? current : { ...current, [key]: true }))
      else if (message.type === "canvas-layout") setLayouts((current) => ({ ...current, [key]: { height: message.height, sections: message.sections } }))
      else if (message.type === "canvas-math") setTallies((current) => ({ ...current, [key]: message.tally }))
      else if (message.type === "canvas-editing") setEditing(message.on ? key : null)
      else if (message.type === "canvas-commit") {
        const pageId = placed.find((item) => item.key === key)?.frame.pageId
        // Only words the block marks as changeable are taken, and only as text.
        const takes = (blockId: string) => typeof message.value === "string" && entryOf(blockId)?.editableFields.some((field) => field.kind === "text" && field.path === message.path)
        // Words put back as the block has them are no change at all.
        const kept = (item: BoardSection) => {
          const { [message.path]: was, ...rest } = item.contentOverrides
          void was
          return readPath(entryOf(item.blockId)?.defaults, message.path) === message.value ? rest : { ...rest, [message.path]: message.value }
        }
        if (pageId) change(pageId, (sections) => sections.map((item) => (item.id === message.sectionId && takes(item.blockId) ? { ...item, contentOverrides: kept(item) } : item)))
      } else if (message.type === "canvas-wheel") {
        const rect = frames.current[key]?.getBoundingClientRect()
        const base = area.current?.getBoundingClientRect()
        if (rect && base) pan(message.dx, message.dy, message.zoom, rect.left - base.left + message.x * zoomNow.current, rect.top - base.top + message.y * zoomNow.current)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [change, pan, placed])

  // The wheel moves the board; with Ctrl or Cmd it zooms about the pointer.
  useEffect(() => {
    const el = area.current
    if (!el) return
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const base = el.getBoundingClientRect()
      pan(event.deltaX, event.deltaY, event.ctrlKey || event.metaKey, event.clientX - base.left, event.clientY - base.top)
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [pan, started])

  const grab = useRef<{ x: number; y: number } | null>(null)

  const setThemes = (next: string) => {
    if (!board || next === themes) return
    const list: Theme[] = next === "both" ? ["day", "night"] : [next === "night" ? "night" : "day"]
    show({ ...board, frames: framesFor(board.pages, list, widthsShown()) })
    tell(next === "both" ? "Day and Night" : next === "night" ? "Night" : "Day", 1200)
  }
  const start = (packId: string, starterId: string) => {
    const pack = packOf(packId)
    if (!pack) return
    show(boardFromStarter(pack, starterId, manifest, version))
    setSelection(null)
    setStarting(false)
  }
  const load = () => {
    const parsed = parseBoard(pasted, manifest, packs, screens)
    if (!parsed.ok) return setProblems(parsed.errors)
    show(parsed.board)
    setSelection(null)
    setLoading(false)
    setStarting(false)
    setPasted("")
    setProblems([])
  }
  const copy = async (what: "board" | "link" | "sheet" | "handover" | "code") => {
    if (!board) return
    const text = serializeBoard(board)
    let out: string | undefined
    try {
      out =
        what === "board" ? text
        : what === "sheet" ? pickSheet(board, manifest, screens)
        : what === "handover" ? handover(board, text, manifest, packs, screens)
        : what === "code" ? chosenPage && pageCode(chosenPage, manifest, packs, screens)
        : await shareLink(text, window.location.href)
      if (out) await navigator.clipboard.writeText(out)
    } catch {
      return tell("The browser would not copy. Bring this tab to the front and try again.", 5000)
    }
    window.clearTimeout(copiedTimer.current)
    setCopied(out ? what : "large")
    copiedTimer.current = window.setTimeout(() => setCopied(null), out ? 1500 : 4000)
    if (!out) tell("Too large for a link: save the board as a file", 5000)
    else if (what === "link" && text.includes('"local:')) tell("Link copied. Pictures from this computer stay here: the link shows the blocks' own.", 6000)
    else tell(what === "code" ? "The page's code is copied" : "Copied", 1500)
  }
  const save = () => {
    if (!board) return
    const link = document.createElement("a")
    const address = URL.createObjectURL(new Blob([serializeBoard(board)], { type: "application/json" }))
    link.href = address
    link.download = `${board.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "board"}.board.json`
    link.click()
    // Let go of the address once the browser has had time to start saving.
    window.setTimeout(() => URL.revokeObjectURL(address), 1000)
  }
  const open = async (picked?: File) => {
    if (!picked) return
    const text = await picked.text()
    const parsed = parseBoard(text, manifest, packs, screens)
    if (parsed.ok) {
      show(parsed.board)
      setSelection(null)
      setStarting(false)
    } else {
      // What is wrong shows where a pasted board's problems do.
      setPasted(text)
      setProblems(parsed.errors)
      setLoading(true)
    }
  }

  const picture = chosenEntry?.editableFields.find((field) => field.kind === "image")
  const setPicture = (src?: string, srcDark?: string) => {
    if (!selection || !chosen || !picture || picture.kind !== "image") return
    const rest = Object.fromEntries(Object.entries(chosen.contentOverrides).filter(([path]) => path !== picture.path && path !== picture.nightPath))
    patch(selection.pageId, selection.sectionId, {
      contentOverrides: src ? { ...rest, [picture.path]: src, ...(picture.nightPath ? { [picture.nightPath]: srcDark ?? src } : {}) } : rest,
    })
  }

  // The bar sits over the chosen section, in the frame it was picked in.
  const anchor = selection && placed.find(({ key }) => key === selection.frame)
  const anchorBox = anchor && layouts[anchor.key]?.sections.find(({ id }) => id === selection?.sectionId)
  const index = chosenPage && chosen ? chosenPage.sections.indexOf(chosen) : -1
  const look = chosen && chosenEntry ? lookOf(chosenEntry, chosen.look) : undefined
  const groups = [...new Set(manifest.map(({ group }) => group ?? "More"))]
  const screenGroups = [...new Set(screens.map(({ group }) => group))]

  const barShown = !!(selection && anchor && !comparing && (chosenScreen || (chosen && chosenEntry && anchorBox)))
  useLayoutEffect(() => {
    const el = bar.current
    if (!el || !barShown) return
    const watch = new ResizeObserver(() => setBarWidth(el.offsetWidth))
    watch.observe(el)
    return () => watch.disconnect()
  }, [barShown, chosenScreen])
  // Compare takes the focus while it is open and hands it back after.
  useEffect(() => {
    if (!comparing) return
    const before = document.activeElement as HTMLElement | null
    overlay.current?.focus()
    return () => before?.focus?.()
  }, [comparing])
  const register = useCallback((name: string, el: HTMLIFrameElement | null) => {
    if (el) return void (frames.current[name] = el)
    delete frames.current[name]
    // A frame that leaves the board takes what it last said with it,
    // whichever change removed it.
    const without = <T,>(current: Record<string, T>) => {
      if (!(name in current)) return current
      const rest = { ...current }
      delete rest[name]
      return rest
    }
    setReady(without)
    setLayouts(without)
    setTallies(without)
  }, [])

  // Nearer or further about the middle of the window.
  const zoomBy = (factor: number) => {
    const el = area.current
    if (!el) return
    setView((current) => {
      const next = Math.min(1.5, Math.max(0.05, current.zoom * factor))
      const ratio = next / current.zoom
      const x = el.clientWidth / 2
      const y = el.clientHeight / 2
      return { zoom: next, x: x - (x - current.x) * ratio, y: y - (y - current.y) * ratio }
    })
  }

  if (!started)
    return (
      <div className={cn("relative h-dvh", mat)}>
        <Grain />
      </div>
    )

  return (
    <div className={cn("relative h-dvh overflow-hidden text-foreground", mat)}>
      <Grain />
      <div
        ref={area}
        inert={comparing}
        className="absolute inset-0 touch-none"
        onPointerDown={(event) => {
          if (event.button !== 0 && event.button !== 1) return
          release()
          setSelection(null)
          setTrying(null)
          post(editing ? frames.current[editing] : null, { type: "canvas-edit-stop" })
          grab.current = { x: event.clientX, y: event.clientY }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const from = grab.current
          if (!from) return
          grab.current = { x: event.clientX, y: event.clientY }
          setView((current) => ({ ...current, x: current.x + event.clientX - from.x, y: current.y + event.clientY - from.y }))
        }}
        onPointerUp={(event) => {
          grab.current = null
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
        }}
        onPointerCancel={() => {
          // A drag the browser takes away ends where it stood.
          grab.current = null
        }}
      >
        <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}>
          {board &&
            placed.map(({ frame, key, x }) => {
              const shown = page(frame.pageId)
              if (!shown) return null
              return (
                <FrameView
                  key={key}
                  frame={frame}
                  page={shown}
                  x={x}
                  zoom={view.zoom}
                  layout={layouts[key]}
                  selected={selection?.pageId === frame.pageId ? selection.sectionId : undefined}
                  editing={editing === key}
                  active={selection?.frame === key}
                  trying={trying === key}
                  whole={shown.kind === "app" && selection?.pageId === frame.pageId}
                  drop={drag && drag.pageId === frame.pageId ? drag.index : null}
                  register={register}
                  onSelect={(sectionId) => {
                    release()
                    if (trying !== key) setTrying(null)
                    post(editing ? frames.current[editing] : null, { type: "canvas-edit-stop" })
                    setSelection(sectionId !== null ? { pageId: frame.pageId, sectionId, frame: key } : null)
                  }}
                  onEdit={(px, py) => {
                    frames.current[key]?.contentWindow?.focus()
                    post(frames.current[key], { type: "canvas-edit-at", x: px, y: py })
                  }}
                  onDrag={(sectionId, at) => setDrag({ pageId: frame.pageId, sectionId, index: at })}
                  onCancel={() => setDrag(null)}
                  onInsert={(sectionId) => {
                    // Words being changed are kept first, as on a choice.
                    post(editing ? frames.current[editing] : null, { type: "canvas-edit-stop" })
                    if (trying !== key) setTrying(null)
                    setSelection({ pageId: frame.pageId, sectionId, frame: key })
                    setAdding(true)
                  }}
                  onNote={(sectionId) => setNoting({ pageId: frame.pageId, sectionId, text: shown.sections.find(({ id }) => id === sectionId)?.note ?? "" })}
                  onDrop={() => {
                    if (drag && drag.index !== null) {
                      const to = drag.index
                      change(drag.pageId, (sections) => {
                        const from = sections.findIndex(({ id }) => id === drag.sectionId)
                        if (from < 0) return sections
                        const next = [...sections]
                        const [moved] = next.splice(from, 1)
                        next.splice(to > from ? to - 1 : to, 0, moved)
                        return next
                      })
                    }
                    setDrag(null)
                  }}
                />
              )
            })}
        </div>
      </div>

      {/* Over each page's first frame, the page's name and its letter;
          over every frame its width and theme, at a size that reads
          whatever the zoom. The chosen frame's name is in ink. */}
      {board &&
        !comparing &&
        placed.map(({ frame, key, x }, i) => {
          const shown = page(frame.pageId)
          const first = placed.findIndex((item) => item.frame.pageId === frame.pageId) === i
          const lit = selection?.frame === key
          return (
            <div key={key} className="pointer-events-none absolute flex flex-col" style={{ left: view.x + x * view.zoom, top: view.y - 40, width: frame.width * view.zoom }}>
              <div className="flex h-4 items-center gap-1.5 whitespace-nowrap">
                {first && shown?.letter && <span className="flex size-4 shrink-0 items-center justify-center rounded-sm bg-foreground text-xs font-medium text-background">{shown.letter}</span>}
                {first && <Text variant="small" className="font-medium text-foreground">{shown?.name}</Text>}
              </div>
              <button type="button" aria-label={`Zoom to ${shown?.name ?? "the frame"}, ${widthName(frame.width)}`} className="pointer-events-auto flex h-4 w-max max-w-full cursor-pointer items-center gap-1.5 overflow-hidden whitespace-nowrap" onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  focus(key)
                  // The pointer's click leaves no ring behind on the name.
                  event.currentTarget.blur()
                }}
              >
                <Text variant="small" mono className={cn("shrink-0 tabular-nums", lit && "text-foreground")}>{widthName(frame.width)}</Text>
                <Text variant="small" className="flex items-center [&_svg]:size-3" aria-label={frame.theme === "night" ? "Night" : "Day"}>{frame.theme === "night" ? <MoonIcon /> : <SunIcon />}</Text>
              </button>
            </div>
          )
        })}

      {/* Under each frame: the page's note, once, and what Show the math
          counted there. */}
      {board &&
        placed.map(({ frame, key, x }, i) => {
          const shown = page(frame.pageId)
          const tally = math ? tallies[key] : undefined
          const note = placed.findIndex((item) => item.frame.pageId === frame.pageId) === i ? shown?.note : undefined
          const tall = Math.max(layouts[key]?.height ?? 0, heights[frame.width])
          if (!tally && !note) return null
          return (
            <div key={key} className="pointer-events-none absolute flex flex-col gap-2" style={{ left: view.x + x * view.zoom, top: view.y + tall * view.zoom + 12, width: Math.max(frame.width * view.zoom, 260) }}>
              {note && (
                <button
                  type="button"
                  aria-label="Change the page's note"
                  className={cn("pointer-events-auto flex flex-col gap-1 rounded-xl p-3 text-start hover:bg-popover", chrome)}
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={(event) => {
                    settle(event)
                    setNoting({ pageId: frame.pageId, sectionId: "", text: note })
                  }}
                >
                  <Text variant="muted">Note</Text>
                  <Text variant="reading" className="whitespace-pre-line">{note}</Text>
                </button>
              )}
              {tally && (
                <div className={cn("flex flex-col gap-1 rounded-xl p-3", chrome)}>
                  <div className="flex items-center gap-2">
                    <span className={cn("size-2 rounded-full", tally.off ? "bg-destructive" : "bg-success")} />
                    <Text variant="strong">{tally.off ? `${tally.off} off the rules` : "All on the rules"}</Text>
                  </div>
                  <Text variant="small" mono className="tabular-nums">Type {tally.sizes.map((item) => `${item.size}${item.name ? ` ${item.name}` : ""}`).filter((item, n, all) => all.indexOf(item) === n).join(", ")}</Text>
                  <Text variant="small" mono className="tabular-nums">Weights {tally.weights.join(", ")}</Text>
                  {tally.gaps.length > 0 && <Text variant="small" mono className="tabular-nums">Between sections {tally.gaps.map((item) => `${item.px}${item.name ? ` ${item.name}` : ""}`).join(", ")}</Text>}
                  {tally.widths.length > 0 && <Text variant="small" mono className="tabular-nums">Widths {tally.widths.map((item) => `${item.px}${item.name ? ` ${item.name}` : ""}`).join(", ")}</Text>}
                </div>
              )}
            </div>
          )
        })}

      <div inert={comparing} className={cn("absolute top-3 left-3 flex h-10 items-center gap-1 rounded-xl ps-1.5 pe-1.5", !board && "pe-3", chrome)} onClick={settle} onPointerDown={(event) => event.stopPropagation()}>
        <Tip label="Back to António" side="bottom">
          <Button variant="ghost" size="icon" nativeButton={false} aria-label="Back to António" render={<Link href="/catalogue" />}>
            <ArrowLeftIcon />
          </Button>
        </Tip>
        <h1 className="text-sm font-medium">Canvas</h1>
        {board && (
          <>
            <Text variant="muted" className="px-1">/</Text>
            <Tip label="Rename the board" side="bottom">
              <Button variant="ghost" size="sm" onClick={() => setNaming({ pageId: "", text: board.name })}>
                {board.name} <PencilIcon data-icon="inline-end" />
              </Button>
            </Tip>
          </>
        )}
      </div>
      {/* What a board is for: passing it on. */}
      {board && (
        <div inert={comparing} className={cn("absolute top-3 right-3 flex h-10 items-center gap-1 rounded-xl px-1.5", chrome)} onClick={settle} onPointerDown={(event) => event.stopPropagation()}>
          <Tip label="Copy a link to this board" side="bottom">
            <Button variant="ghost" size="icon" aria-label="Copy a link to this board" onClick={() => copy("link")}>
              <LinkIcon />
            </Button>
          </Tip>
          <Tip label="Copy the board, its pick sheet and the guide for an assistant" side="bottom">
            <Button size="sm" onClick={() => copy("handover")}>
              <AiSparkleFilledIcon data-icon="inline-start" /> {copied === "handover" ? "Copied" : "Hand over"}
            </Button>
          </Tip>
        </div>
      )}
      {/* What just happened, in words, read out as it shows. */}
      <div role="status" aria-live="polite" className="pointer-events-none absolute top-16 left-3 z-50 max-w-100">
        {notice && (
          <div className={cn("rounded-xl px-3 py-2", chrome)}>
            <Text>{notice}</Text>
          </div>
        )}
      </div>

      {/* The bar on the chosen section. */}
      {selection && chosen && chosenEntry && anchor && anchorBox && !comparing && (
        <div
          ref={bar}
          onClick={settle}
          className={cn("absolute flex h-9 w-max items-center gap-1 rounded-xl px-1.5 whitespace-nowrap", chrome)}
          style={{ left: `max(12px, min(${view.x + (anchor.x + anchorBox.left) * view.zoom}px, calc(100% - ${barWidth + 12}px)))`, top: `clamp(64px, ${view.y + anchorBox.top * view.zoom - 52}px, calc(100% - 116px))` }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          <Text variant="strong" className="px-1.5">{chosenEntry.name}</Text>
          <Separator orientation="vertical" className="mx-1 h-4" />
          {chosenEntry.looks.length > 1 && (
            <Select value={chosen.look} onValueChange={(next) => next && patch(selection.pageId, selection.sectionId, { look: String(next) })}>
              <SelectTrigger size="sm" className={quiet} aria-label="Look">
                <SelectValue>{look?.label}</SelectValue>
              </SelectTrigger>
              <SelectContent finalFocus={toBoard}>
                {chosenEntry.looks.map((item) => (
                  <SelectItem key={item.key} value={item.key}>{item.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Text variant="small" mono className="px-1.5 tabular-nums" aria-label={`${look?.width} wide`}>{look?.width}px</Text>
          {((index > 0 && chosenEntry.spacingSteps.length > 1) || canCompare) && <Separator orientation="vertical" className="mx-1 h-4" />}
          {index > 0 && chosenEntry.spacingSteps.length > 1 && (
            <SegmentedControl size="sm" value={chosen.spaceAbove} onValueChange={(next) => patch(selection.pageId, selection.sectionId, { spaceAbove: next as Spacing })} aria-label="Space above">
              <SegmentedControlItem value="section">Apart</SegmentedControlItem>
              <SegmentedControlItem value="joined">Joined</SegmentedControlItem>
            </SegmentedControl>
          )}
          {canCompare && (
            <Tip label="Compare looks" keys="C">
              <Button variant="ghost" size="icon-sm" aria-label="Compare looks" onClick={() => setComparing(true)}>
                <LayersIcon />
              </Button>
            </Tip>
          )}
          <Separator orientation="vertical" className="mx-1 h-4" />
          <Tip label="Move up">
            <Button variant="ghost" size="icon-sm" aria-label="Move up" disabled={index <= 0} onClick={() => move(-1)}>
              <ArrowUpIcon />
            </Button>
          </Tip>
          <Tip label="Move down">
            <Button variant="ghost" size="icon-sm" aria-label="Move down" disabled={!chosenPage || index >= chosenPage.sections.length - 1} onClick={() => move(1)}>
              <ArrowDownIcon />
            </Button>
          </Tip>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="More" />}>
              <MoreHorizontalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent finalFocus={toBoard} align="end" className="w-56">
              {picture &&
                packOf(chosenEntry.pack)?.pictures.map((item) => (
                  <DropdownMenuItem key={item.src} onClick={() => setPicture(item.src, item.srcDark)}>Picture: {item.label}</DropdownMenuItem>
                ))}
              {picture && <DropdownMenuItem onClick={() => file.current?.click()}>Picture from this computer</DropdownMenuItem>}
              {picture && <DropdownMenuItem onClick={() => setPicture()}>The block&apos;s own picture</DropdownMenuItem>}
              {picture && <DropdownMenuSeparator />}
              <DropdownMenuItem onClick={() => setNoting({ pageId: selection.pageId, sectionId: selection.sectionId, text: chosen.note ?? "" })}>{chosen.note ? "Change the note" : "Add a note"}</DropdownMenuItem>
              <DropdownMenuItem onClick={duplicate}>
                <CopyIcon /> Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onClick={remove}>
                <TrashIcon /> Remove
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => chosenPage && setNoting({ pageId: chosenPage.id, sectionId: "", text: chosenPage.note ?? "" })}>{chosenPage?.note ? "Change the page's note" : "Add a note to the page"}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => chosenPage && setNaming({ pageId: chosenPage.id, text: chosenPage.name })}>Rename the page</DropdownMenuItem>
              <DropdownMenuItem onClick={duplicatePage}>Duplicate the page as an alternative</DropdownMenuItem>
              <DropdownMenuItem onClick={() => copy("code")}>Copy the page&apos;s code</DropdownMenuItem>
              {board && board.pages.length > 1 && <DropdownMenuItem variant="destructive" onClick={removePage}>Remove the page</DropdownMenuItem>}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      {/* The bar on a chosen app page: its screen and the state it is in. */}
      {selection && chosenPage && chosenScreen && anchor && !comparing && (
        <div
          ref={bar}
          onClick={settle}
          className={cn("absolute flex h-9 w-max items-center gap-1 rounded-xl px-1.5 whitespace-nowrap", chrome)}
          style={{ left: `max(12px, min(${view.x + anchor.x * view.zoom}px, calc(100% - ${barWidth + 12}px)))`, top: `clamp(64px, ${view.y - 104}px, calc(100% - 116px))` }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          <Select
            value={chosenScreen.id}
            onValueChange={(next) => {
              const screen = screenOf(String(next))
              // The aside chosen stays beside the new screen where it takes one.
              if (screen) setPage(selection.pageId, { screen: screen.id, state: screen.states[0].key, name: screen.name, ...(screen.asides.length ? {} : { aside: undefined, asideWidth: undefined }) })
            }}
          >
            <SelectTrigger size="sm" className={quiet} aria-label="Screen">
              <SelectValue>{chosenScreen.name}</SelectValue>
            </SelectTrigger>
            <SelectContent finalFocus={toBoard}>
              {screens.map((item) => (
                <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {chosenScreen.states.length > 1 && (
            <Select value={chosenPage.state} onValueChange={(next) => next && setPage(selection.pageId, { state: String(next) })}>
              <SelectTrigger size="sm" className={quiet} aria-label="State">
                <SelectValue>{chosenScreen.states.find(({ key }) => key === chosenPage.state)?.label}</SelectValue>
              </SelectTrigger>
              <SelectContent finalFocus={toBoard}>
                {chosenScreen.states.map((item) => (
                  <SelectItem key={item.key} value={item.key}>{item.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          {chosenScreen.asides.length > 0 && (
            <Select value={chosenPage.aside ?? "own"} onValueChange={(next) => next && setPage(selection.pageId, { aside: next === "own" ? undefined : String(next), ...(next === "own" || next === "none" ? { asideWidth: undefined } : {}) })}>
              <SelectTrigger size="sm" className={quiet} aria-label="Aside">
                <SelectValue>Aside: {chosenPage.aside === "none" ? "none" : (chosenScreen.asides.find(({ key }) => key === chosenPage.aside)?.label ?? "its own")}</SelectValue>
              </SelectTrigger>
              <SelectContent finalFocus={toBoard}>
                <SelectItem value="own">Its own</SelectItem>
                <SelectItem value="none">None</SelectItem>
                {chosenScreen.asides.map((item) => (
                  <SelectItem key={item.key} value={item.key}>{item.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          {chosenPage.aside !== undefined && chosenPage.aside !== "none" && (
            <Select value={String(chosenPage.asideWidth ?? 360)} onValueChange={(next) => next && setPage(selection.pageId, { asideWidth: next === "half" ? "half" : next === "360" ? undefined : Number(next) })}>
              <SelectTrigger size="sm" className={quiet} aria-label="Aside width">
                <SelectValue>{chosenPage.asideWidth === "half" ? "Half" : (chosenPage.asideWidth ?? 360)}</SelectValue>
              </SelectTrigger>
              <SelectContent finalFocus={toBoard}>
                {["280", "360", "480", "560", "half"].map((item) => (
                  <SelectItem key={item} value={item}>{item === "half" ? "Half" : item}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Separator orientation="vertical" className="mx-1 h-4" />
          {canCompare && (
            <Tip label="Compare states" keys="C">
              <Button variant="ghost" size="icon-sm" aria-label="Compare states" onClick={() => setComparing(true)}>
                <LayersIcon />
              </Button>
            </Tip>
          )}
          {/* The page handed to the pointer: its buttons, menus and fields
              answer as they do in an app, until Escape. */}
          <Tip label={trying === anchor.key ? "Hand the page back" : "Try it: use the page as built"} keys={trying === anchor.key ? "Esc" : undefined}>
            <Button
              variant={trying === anchor.key ? "secondary" : "ghost"}
              size="icon-sm"
              aria-label={trying === anchor.key ? "Stop" : "Try it"}
              aria-pressed={trying === anchor.key}
              onClick={() => {
                if (trying === anchor.key) return setTrying(null)
                setTrying(anchor.key)
                frames.current[anchor.key]?.contentWindow?.focus()
                tell("The page is live in this frame. Escape hands it back.", 4000)
              }}
            >
              {trying === anchor.key ? <StopIcon /> : <PlayIcon />}
            </Button>
          </Tip>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="More" />}>
              <MoreHorizontalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent finalFocus={toBoard} align="end" className="w-64">
              <DropdownMenuItem onClick={() => copy("code")}>Copy the page&apos;s code</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setNoting({ pageId: selection.pageId, sectionId: "", text: chosenPage.note ?? "" })}>{chosenPage.note ? "Change the note" : "Add a note"}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setNaming({ pageId: chosenPage.id, text: chosenPage.name })}>Rename the page</DropdownMenuItem>
              <DropdownMenuItem onClick={duplicatePage}>Duplicate the page as an alternative</DropdownMenuItem>
              {board && board.pages.length > 1 && (
                <DropdownMenuItem variant="destructive" onClick={removePage}>
                  <TrashIcon /> Remove the page
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      <input
        ref={file}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (event) => {
          const picked = event.target.files?.[0]
          event.target.value = ""
          if (picked) setPicture(await keepPicture(picked))
        }}
      />

      <input
        ref={boardFile}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(event) => {
          const picked = event.target.files?.[0]
          event.target.value = ""
          open(picked)
        }}
      />

      {/* The dock: four actions and the zoom. On a phone it scrolls sideways. */}
      <div inert={comparing} className={cn("absolute bottom-4 left-1/2 flex h-11 -translate-x-1/2 items-center gap-1 rounded-xl px-2 whitespace-nowrap max-sm:right-3 max-sm:left-3 max-sm:site-scroll max-sm:translate-x-0 max-sm:flex-nowrap max-sm:*:shrink-0", chrome)} onClick={settle} onPointerDown={(event) => event.stopPropagation()}>
        <Tip label="Add a block or a screen" keys="⌘K">
          <Button variant="ghost" size="icon" aria-label="Add" onClick={() => setAdding(true)}>
            <PlusIcon />
          </Button>
        </Tip>
        <Tip label={chosenScreen ? "Compare states" : "Compare looks"} keys="C">
          <Button variant="ghost" size="icon" aria-label={chosenScreen ? "Compare states" : "Compare looks"} disabled={!canCompare} onClick={() => setComparing(true)}>
            <LayersIcon />
          </Button>
        </Tip>
        <Tip label={math ? "Hide the math" : "Show the math"} keys="M">
          <Button variant={math ? "secondary" : "ghost"} size="icon" aria-label="Show the math" aria-pressed={math} onClick={() => setMath((on) => !on)}>
            <HashIcon />
          </Button>
        </Tip>
        <Separator orientation="vertical" className="mx-1 h-4" />
        <SegmentedControl value={themes} onValueChange={setThemes} aria-label="Day and Night">
          <Tip label="Day">
            <SegmentedControlItem value="day" aria-label="Day">
              <SunIcon />
            </SegmentedControlItem>
          </Tip>
          <Tip label="Night">
            <SegmentedControlItem value="night" aria-label="Night">
              <MoonIcon />
            </SegmentedControlItem>
          </Tip>
          <Tip label="Day and Night side by side">
            <SegmentedControlItem value="both" aria-label="Both">
              <SunIcon />
              <MoonIcon />
            </SegmentedControlItem>
          </Tip>
        </SegmentedControl>
        <DropdownMenu>
          <Tip label="Widths on show">
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Widths" />}>
              <MonitorIcon />
            </DropdownMenuTrigger>
          </Tip>
          <DropdownMenuContent finalFocus={toBoard} align="center" side="top" className="w-32">
            {board && <WidthItems board={board} onToggle={toggleWidth} />}
          </DropdownMenuContent>
        </DropdownMenu>
        <Separator orientation="vertical" className="mx-1 h-4" />
        <DropdownMenu>
          <Tip label="Board: files, undo, keys">
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Board" />}>
              <MenuIcon />
            </DropdownMenuTrigger>
          </Tip>
          <DropdownMenuContent finalFocus={toBoard} align="end" side="top" className="w-64">
            <DropdownMenuItem closeOnClick={false} onClick={() => copy("sheet")}>{copied === "sheet" ? "Copied" : "Copy the pick sheet"}</DropdownMenuItem>
            <DropdownMenuItem closeOnClick={false} onClick={() => copy("board")}>{copied === "board" ? "Copied" : "Copy board JSON"}</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLoading(true)}>Load board JSON</DropdownMenuItem>
            <DropdownMenuItem onClick={save}>Save as a file</DropdownMenuItem>
            <DropdownMenuItem onClick={() => boardFile.current?.click()}>Open a file</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setStarting(true)}>Start from a page</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled={!past.length} onClick={() => step(true)}>
              Undo <Kbd className="ms-auto">⌘Z</Kbd>
            </DropdownMenuItem>
            <DropdownMenuItem disabled={!future.length} onClick={() => step(false)}>
              Redo <Kbd className="ms-auto">⇧⌘Z</Kbd>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setKeys(true)}>
              Keys <Kbd className="ms-auto">?</Kbd>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Separator orientation="vertical" className="mx-1 h-4" />
        <Tip label="Zoom out">
          <Button variant="ghost" size="icon" aria-label="Zoom out" onClick={() => zoomBy(1 / 1.25)}>
            <ZoomOutIcon />
          </Button>
        </Tip>
        <Tip label="Fit the board to the window" keys="0">
          <Button variant="ghost" className="w-14 tabular-nums" onClick={fit} aria-label="Fit the board to the window">{Math.round(view.zoom * 100)}%</Button>
        </Tip>
        <Tip label="Zoom in">
          <Button variant="ghost" size="icon" aria-label="Zoom in" onClick={() => zoomBy(1.25)}>
            <ZoomInIcon />
          </Button>
        </Tip>
      </div>

      {/* Compare looks: the chosen section in each of its looks, the same
          words in each, lettered. A letter keeps that look. */}
      {comparing && chosenPage && (chosenScreen || (chosen && chosenEntry)) && (
        <div ref={overlay} role="dialog" aria-modal="true" aria-label={chosenScreen ? "Compare states" : "Compare looks"} tabIndex={-1} className={cn("absolute inset-0 z-40 flex flex-col gap-6 overflow-auto p-6 pt-3 outline-none", mat)} onPointerDown={(event) => event.stopPropagation()}>
          <Grain pinned />
          <div className={cn("flex flex-wrap items-center gap-3 rounded-xl px-3 py-2", chrome)}>
            <Text variant="strong">{chosenScreen ? `${chosenScreen.name}, ${choices.length} states` : `${chosenEntry?.name}, ${choices.length} looks`}</Text>
            <Text variant="muted">Press a letter to keep one.</Text>
            <div className="ml-auto flex items-center gap-2">
              <SegmentedControl value={String(compare.width)} onValueChange={(next) => setCompare((current) => ({ ...current, width: next === "390" ? 390 : next === "1024" ? 1024 : 1440 }))} aria-label="Width">
                <SegmentedControlItem value="1440">1440</SegmentedControlItem>
                {chosenScreen && <SegmentedControlItem value="1024">1024</SegmentedControlItem>}
                <SegmentedControlItem value="390">Phone</SegmentedControlItem>
              </SegmentedControl>
              <SegmentedControl value={compare.theme} onValueChange={(next) => setCompare((current) => ({ ...current, theme: next === "night" ? "night" : "day" }))} aria-label="Theme">
                <SegmentedControlItem value="day">Day</SegmentedControlItem>
                <SegmentedControlItem value="night">Night</SegmentedControlItem>
              </SegmentedControl>
              <Button variant="outline" onClick={() => setComparing(false)}>
                Close <Kbd>Esc</Kbd>
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap items-start gap-4">
            {choices.map((item, i) => {
              const width = !chosenScreen && compare.width === 1024 ? 1440 : compare.width
              const across = chosenScreen ? Math.min(choices.length, 3) : choices.length
              const size = width === 390 ? 300 : Math.max(360, Math.min(720, (windowWidth - 50 - 16 * (across - 1)) / across - 2))
              const current = item.key === (chosenScreen ? chosenPage.state : chosen?.look)
              return (
                <div key={item.key} className={cn("flex flex-col overflow-hidden rounded-xl border bg-card", current ? "border-ring" : "border-(--raised-edge)")}>
                  {chosenScreen ? (
                    <LookFrame page={{ ...chosenPage, state: item.key }} width={width} theme={compare.theme} size={size} />
                  ) : (
                    <LookFrame page={drawn(chosenPage, pictures)} sectionId={chosen?.id} look={item.key} width={width} theme={compare.theme} size={size} />
                  )}
                  <div className="flex items-center gap-2 border-t p-3">
                    {i < 6 && <Kbd>{"ABCDEF"[i]}</Kbd>}
                    <Text className="min-w-0 flex-1 truncate">{item.label}</Text>
                    <Button variant={current ? "default" : "outline"} onClick={() => keep(i)}>{current ? "Kept" : "Keep"}</Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <CommandDialog size="lg" open={adding} onOpenChange={setAdding} title="Add a block" description="Search the blocks and screens. A block goes under the chosen section, a screen becomes a page of its own.">
        <Command>
          <CommandInput placeholder="Add a block or a screen" />
          <CommandList>
            <CommandEmpty>Nothing by that name.</CommandEmpty>
            {board?.pages.some(({ kind }) => kind === "site") && groups.map((group) => (
              <CommandGroup key={group} heading={group}>
                {manifest
                  .filter((entry) => (entry.group ?? "More") === group)
                  .map((entry) => (
                    <CommandItem key={entry.id} value={`${entry.name} ${entry.id}`} onSelect={() => add(entry.id)}>
                      <span>{entry.name}</span>
                      {entry.looks.length > 1 && <span data-slot="command-detail" className="ml-auto text-xs text-muted-foreground">{entry.looks.length} looks</span>}
                    </CommandItem>
                  ))}
              </CommandGroup>
            ))}
            {screenGroups.map((group) => (
              <CommandGroup key={group} heading={`App screens: ${group}`}>
                {screens
                  .filter((screen) => screen.group === group)
                  .map((screen) => (
                    <CommandItem key={screen.id} value={`${screen.name} ${screen.id} app screen`} onSelect={() => addScreen(screen.id)}>
                      <span>{screen.name}</span>
                      <span data-slot="command-detail" className="ml-auto text-xs text-muted-foreground">{screen.states.length > 1 ? `${screen.states.length} states` : "A page of its own"}</span>
                    </CommandItem>
                  ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>

      <Dialog open={starting} onOpenChange={(open) => (board || open) && setStarting(open)}>
        <DialogContent showCloseButton={!!board}>
          <DialogHeader>
            <DialogTitle>Start from a page</DialogTitle>
            <DialogDescription>A board opens on a real page. Change it from there.</DialogDescription>
          </DialogHeader>
          {packs.map((pack) => (
            <div key={pack.id} className="flex flex-col gap-2">
              <Text variant="eyebrow">{pack.name}</Text>
              <div className="flex flex-wrap gap-2">
                {pack.starters.map((starter) => (
                  <Button key={starter.id} variant="outline" onClick={() => start(pack.id, starter.id)}>{starter.name}</Button>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <Text variant="eyebrow">App</Text>
            <div className="flex flex-wrap gap-2">
              {screens
                .filter(({ group }) => group === "Starters")
                .map((screen) => (
                  <Button
                    key={screen.id}
                    variant="outline"
                    onClick={() => {
                      show(boardFromScreen(screen, version))
                      setSelection(null)
                      setStarting(false)
                    }}
                  >
                    {screen.name}
                  </Button>
                ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setLoading(true)}>Load board JSON</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={loading}
        onOpenChange={(open) => {
          setLoading(open)
          if (!open) setProblems([])
        }}
      >
        <DialogContent className="sm:max-w-140">
          <DialogHeader>
            <DialogTitle>Load board JSON</DialogTitle>
            <DialogDescription>Paste a board, from Canvas or written by an assistant.</DialogDescription>
          </DialogHeader>
          <Textarea value={pasted} onChange={(event) => setPasted(event.target.value)} rows={10} className="max-h-80 font-mono" aria-label="Board JSON" aria-invalid={problems.length > 0 || undefined} aria-describedby={problems.length > 0 ? "canvas-board-problems" : undefined} />
          {problems.length > 0 && (
            <div id="canvas-board-problems" role="alert" className="flex max-h-40 flex-col gap-1 overflow-auto">
              {problems.map((problem) => (
                <Text key={problem} tone="destructive">{problem}</Text>
              ))}
            </div>
          )}
          <DialogFooter>
            <Button onClick={load} disabled={!pasted.trim()}>Load</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={noting !== null} onOpenChange={(open) => !open && setNoting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Note</DialogTitle>
            <DialogDescription>A remark for whoever reads the board next. It goes into the pick sheet and changes nothing drawn.</DialogDescription>
          </DialogHeader>
          <Textarea value={noting?.text ?? ""} onChange={(event) => setNoting((current) => current && { ...current, text: event.target.value })} rows={4} aria-label="Note" />
          <DialogFooter>
            <Button
              onClick={() => {
                if (!noting) return
                const note = noting.text.trim() || undefined
                if (noting.sectionId) patch(noting.pageId, noting.sectionId, { note })
                else setPage(noting.pageId, { note })
                setNoting(null)
              }}
            >
              Keep
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={naming !== null} onOpenChange={(open) => !open && setNaming(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{naming?.pageId ? "Rename the page" : "Rename the board"}</DialogTitle>
            <DialogDescription>{naming?.pageId ? "The name over the page's frames and in the pick sheet." : "The name of the board, and of the file it saves as."}</DialogDescription>
          </DialogHeader>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const name = naming?.text.trim()
              if (!naming || !name) return
              if (naming.pageId) setPage(naming.pageId, { name })
              else setBoard((current) => current && { ...current, name })
              setNaming(null)
            }}
          >
            <Input value={naming?.text ?? ""} onChange={(event) => setNaming((current) => current && { ...current, text: event.target.value })} aria-label="Name" autoFocus />
            <DialogFooter>
              <Button type="submit" disabled={!naming?.text.trim()}>Keep</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={keys} onOpenChange={setKeys}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Keys</DialogTitle>
            <DialogDescription>The same wherever the pointer is, on the board or in a frame.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            {shortcuts.map(([key, does]) => (
              <div key={key} className="flex items-center justify-between gap-4">
                <Text>{does}</Text>
                <Kbd>{key}</Kbd>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { Board }

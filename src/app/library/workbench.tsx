"use client"

import { TopRowActions } from "@/app/site-shell"
import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactElement,
  type RefObject,
  type ReactNode,
} from "react"
import { cn } from "cn"

import { ArrowUpRightIcon, MonitorIcon } from "@/components/icons"
import { CodeIcon, MonitorWideIcon, SmartphoneIcon, TabletIcon } from "@/components/site-icons"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

import { tileStack } from "./demos/row"

type Width = "phone" | "tablet" | "full" | "wide"

// Wide is a 1440 desktop, scaled down to fit when the page is narrower.
const wideWidth = 1440

const maxWidths: Record<Width, number | undefined> = { phone: 390, tablet: 768, full: undefined, wide: wideWidth }

// What the stage adds on each side of a demo: its 40 padding and 1px border.
// A stage width (Phone, Tablet, Wide) is the demo's own; the stage grows by
// twice this.
const stageRoom = 41

const isWidth = (value: unknown): value is Width =>
  value === "phone" || value === "tablet" || value === "full" || value === "wide"

// Chrome icons: 14px.
const icon = { className: "size-3.5" }

// Every icon control has a name in its tooltip and its aria-label.
function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// The piece's code in the real Popover, portalled, so opening it moves
// nothing on the page: Code Block with the file name, Open in a new tab
// (when the page has a preview) and Copy, the code scrolling inside a max
// height of 60 percent of the panel (the window less its 12 above and
// below). Esc closes it and focus goes back to the Code button.
function CodePopover({ file, code, previewHref }: { file: string; code: string; previewHref: string | null }) {
  return (
    <Popover>
      <Tooltip>
        <TooltipTrigger
          render={
            <PopoverTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Code" />}>
              <CodeIcon {...icon} />
            </PopoverTrigger>
          }
        />
        <TooltipContent>Code</TooltipContent>
      </Tooltip>
      <PopoverContent className="max-h-[calc((100dvh-var(--spacing)*6)*0.6)] w-160 max-w-[calc(100vw-var(--spacing)*8)]">
        <CodeBlock className="min-h-0">
          <CodeBlockHeader>
            <CodeBlockTitle>{file}</CodeBlockTitle>
            <CodeBlockActions>
              {previewHref && (
                <Tip label="Open in a new tab">
                  <a
                    href={previewHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open in a new tab"
                    className={buttonVariants({ variant: "ghost", size: "icon-xs" })}
                  >
                    <ArrowUpRightIcon />
                  </a>
                </Tip>
              )}
              <CodeBlockCopyButton value={code} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers className="text-xs">
            {code}
          </CodeBlockContent>
        </CodeBlock>
      </PopoverContent>
    </Popover>
  )
}

// The stage toolbar: the widths and the code, in the top row before Copy
// prompt and Install, a hairline between them, so the page has one row of
// controls (rule 13). Wide desktop shows only on pages that open at wide (App Shell),
// where it helps.
function Toolbar({
  width,
  onWidth,
  wide,
  code,
}: {
  width: Width
  onWidth: (width: Width) => void
  wide: boolean
  code: ReactNode
}) {
  return (
    <div className="flex items-center justify-start gap-2">
      {/* Below 768 every width is the phone's own, so only the code shows. */}
      <ToggleGroup
        className="max-md:hidden"
        aria-label="Preview width"
        size="sm"
        spacing={0.5}
        value={[width]}
        onValueChange={(value) => {
          const picked = value[0]
          if (isWidth(picked)) onWidth(picked)
        }}
      >
        <Tip label="Phone">
          <ToggleGroupItem value="phone" aria-label="Phone">
            <SmartphoneIcon {...icon} />
          </ToggleGroupItem>
        </Tip>
        <Tip label="Tablet">
          <ToggleGroupItem value="tablet" aria-label="Tablet">
            <TabletIcon {...icon} />
          </ToggleGroupItem>
        </Tip>
        <Tip label="Full width">
          <ToggleGroupItem value="full" aria-label="Full width">
            <MonitorIcon {...icon} />
          </ToggleGroupItem>
        </Tip>
        {wide && (
          <Tip label="Wide desktop, 1440">
            <ToggleGroupItem value="wide" aria-label="Wide desktop, 1440">
              <MonitorWideIcon {...icon} />
            </ToggleGroupItem>
          </Tip>
        )}
      </ToggleGroup>
      <Separator orientation="vertical" className="my-auto h-4 max-md:hidden" />
      {code}
    </div>
  )
}

// The frame's width moves between the widths over 300ms on the even curve,
// from its centre. Full is the demo's own width, so the frame is measured
// before and after the change and the width animated between the two;
// afterwards it is left to the layout again. Only on a change the user
// makes; reduced motion jumps.
function useFrameResize(width: Width) {
  const frame = useRef<HTMLDivElement>(null)
  const before = useRef<number | null>(null)

  function measure() {
    before.current = frame.current?.offsetWidth ?? null
    frame.current?.toggleAttribute("data-was-wide", frame.current.dataset.stageWidth === "wide")
  }

  useLayoutEffect(() => {
    const el = frame.current
    const from = before.current
    before.current = null
    if (!el || from === null) return
    const to = el.offsetWidth
    // Wide is scaled, so its width is not the one on screen: it jumps.
    if (from === to || width === "wide" || el.dataset.wasWide !== undefined || prefersReducedMotion(el)) return
    const styles = getComputedStyle(document.documentElement)
    el.getAnimations().forEach((animation) => animation.cancel())
    el.animate(
      // The max width lets go while it moves, so a narrower step can shrink smoothly.
      { width: [`${from}px`, `${to}px`], maxWidth: ["none", "none"] },
      {
        duration: motionMs("--duration-move", 300),
        easing: styles.getPropertyValue("--ease-even").trim() || "ease",
      }
    )
  }, [width])

  return { frame, measure }
}

// At wide: how far the frame (1440, plus the demo tiles' padding and
// border) is zoomed down to fit the space its parent gives it (1 when it
// fits), kept up to date as that space changes.
function useWideZoom(frame: RefObject<HTMLDivElement | null>, wide: boolean) {
  const [zoom, setZoom] = useState(1)
  useLayoutEffect(() => {
    const el = frame.current
    const parent = el?.parentElement
    if (!wide || !el || !parent) return
    const update = () => {
      const rows = el.querySelector("[data-slot=demo-row]")
      setZoom(Math.min(1, parent.clientWidth / (wideWidth + (rows ? 2 * stageRoom : 0))))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [frame, wide])
  return zoom
}

// The same zoom, worked out by a script right after the frame's markup, so
// a page that opens at wide (App Shell) paints at its fitted size before
// its scripts run instead of at 1440 and shrinking seconds later. Below 768
// it does nothing: there wide is drawn at the phone's width (the frame's
// max-md classes), and the page switches to Phone once it runs.
const wideZoomScript = `(function(f){var p=f&&f.parentElement;if(!p||innerWidth<768)return;var r=f.querySelector("[data-slot=demo-row]");f.style.zoom=Math.min(1,p.clientWidth/(${wideWidth}+(r?${2 * stageRoom}:0)))})(document.currentScript&&document.currentScript.previousElementSibling)`

const noStore = () => () => {}

// A demo's name on the stage: its row's label without the leading letter
// ("A Default" reads "Default"), or "Demo 2" for a row with no label.
function demoName(row: HTMLElement, index: number) {
  const label = row.querySelector(":scope > p")
  const text = (label?.querySelector("span:last-child") ?? label)?.textContent?.trim()
  return text || `Demo ${index + 1}`
}

// The demos of a page: its rows that sit in no other row.
function stageRows(frame: HTMLElement) {
  return [...frame.querySelectorAll<HTMLElement>("[data-slot=demo-row]")].filter(
    (row) => !row.parentElement?.closest("[data-slot=demo-row]")
  )
}

// Picks which demo the one stage shows, in the top row before the widths.
// Only on a page with more than one demo.
function DemoSwitcher({ demos, active, onActive }: { demos: string[]; active: number; onActive: (index: number) => void }) {
  return (
    <Select value={String(active)} onValueChange={(value) => onActive(Number(value))}>
      <SelectTrigger size="sm" aria-label="Demo" className="max-w-56 border-transparent hover:bg-accent">
        <SelectValue>{(value: string) => demos[Number(value)]}</SelectValue>
      </SelectTrigger>
      <SelectContent align="end" className="w-auto max-w-80">
        {demos.map((demo, index) => (
          <SelectItem key={index} value={String(index)}>
            {demo}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// The stage: one bordered box, the content's width, filling the room under
// the top row, 40 padding, its demo centred both ways. A page with several
// demos shows one at a time, picked from the menu in the top row; the rest
// stay mounted, hidden. A width sets the demo's own width: the frame adds
// the stage's padding and border around it. At wide the frame is 1440 and
// zoomed down to fit; demos can answer it with in-data-[stage-width=wide]:
// classes. defaultWidth: as before (App Shell opens at wide). tall is kept
// on the API but has nothing to do now.
function Workbench({
  previewHref,
  file,
  code,
  defaultWidth = "full",
  children,
}: {
  previewHref: string | null
  file: string
  tall?: boolean
  defaultWidth?: Width
  code: string
  children: ReactNode
}) {
  // A page that opens at wide opens at Phone on a phone. The first paint
  // already draws wide at the phone's width (the frame's max-md classes),
  // so only the toolbar's pick changes once the page runs.
  const onPhone = useSyncExternalStore(noStore, () => window.matchMedia("(max-width: 767px)").matches, () => false)
  const [picked, setWidth] = useState<Width | null>(null)
  const width = picked ?? (defaultWidth === "wide" && onPhone ? "phone" : defaultWidth)
  const { frame, measure } = useFrameResize(width)
  const zoom = useWideZoom(frame, width === "wide")
  // True only in the server's markup and while hydrating it.
  const serverMarkup = useSyncExternalStore(noStore, () => false, () => true)

  const maxWidth = maxWidths[width]

  // One stage, one demo at a time (Rui's 1920 frame, 8 Dec): the page's
  // demos are read from its rows once it runs, the first shows until then,
  // and a link to a demo's #id opens on that demo.
  const [demos, setDemos] = useState<string[]>([])
  const [active, setActive] = useState(0)
  useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    const rows = stageRows(el)
    rows.forEach((row) => row.setAttribute("data-stage-row", ""))
    setDemos(rows.map(demoName))
    const fromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      const index = hash ? rows.findIndex((row) => row.id === hash || row.querySelector(`[id="${CSS.escape(hash)}"]`)) : -1
      if (index >= 0) setActive(index)
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [frame])
  useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    stageRows(el).forEach((row, index) => row.toggleAttribute("data-stage-active", index === active))
    el.setAttribute("data-ready", "")
  }, [frame, active, demos])

  return (
    <div className="flex flex-1 flex-col">
      <TopRowActions>
        <div className="order-first flex items-center border-r border-border pr-2">
          <Toolbar
            width={width}
            wide={defaultWidth === "wide"}
            onWidth={(next) => {
              measure()
              setWidth(next)
            }}
            code={<CodePopover file={file} code={code} previewHref={previewHref} />}
          />
          {demos.length > 1 && (
            <>
              <Separator orientation="vertical" className="mx-2 my-auto h-4" />
              <DemoSwitcher demos={demos} active={active} onActive={setActive} />
            </>
          )}
        </div>
      </TopRowActions>
      {/* The stage fills the room under the top row, 80 under it and 40 above the foot. */}
      <div className="flex flex-1 flex-col pt-10 pb-10">
        <section aria-label="Preview" className="flex min-h-80 flex-1 flex-col text-foreground">
          <div
            ref={frame}
            data-demo-stage=""
            data-stage-width={width}
            style={{ "--stage-max": maxWidth ? `${maxWidth}px` : undefined, "--stage-phone": `${maxWidths.phone}px`, zoom: width === "wide" ? zoom : undefined } as CSSProperties}
            className={cn(
              // Every stage is tiles, so the room is a tile's padding and border
              // each side (2 by tileRoom). A demo with no named rows at all
              // is one tile: the stage itself, its demo centred, 64 above and
              // below it, where a named tile's demo starts (16, the name, 32).
              "mx-auto flex flex-1 flex-col justify-center gap-6 [--stage-room:--spacing(20.5)] not-has-[[data-slot=demo-row]]:items-center not-has-[[data-slot=demo-row]]:rounded-xl not-has-[[data-slot=demo-row]]:border not-has-[[data-slot=demo-row]]:border-border not-has-[[data-slot=demo-row]]:p-10",
              // One demo at a time: before the page runs, a row's later
              // siblings hide; after, every demo but the picked one.
              "not-data-ready:[&_[data-slot=demo-row]~[data-slot=demo-row]]:hidden data-ready:[&_[data-stage-row]:not([data-stage-active])]:hidden",
              // The shown demo is the stage: it fills the room, 40 padding,
              // the demo centred both ways, its name in the switcher instead.
              // A column that holds the demos stretches with them.
              "[&_:has(>[data-slot=demo-row])]:flex [&_:has(>[data-slot=demo-row])]:flex-1 [&_:has(>[data-slot=demo-row])]:flex-col",
              "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:flex-1 [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:p-10 [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>p]:sr-only",
              "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:flex-1 [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:content-center [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:items-center [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:justify-center [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:py-0",
              tileStack,
              width === "wide"
                ? "w-[calc(var(--stage-max)+var(--stage-room))] shrink-0 max-md:w-full max-md:max-w-[calc(var(--stage-phone)+var(--stage-room))] max-md:shrink"
                : maxWidth
                  ? "w-full max-w-[calc(var(--stage-max)+var(--stage-room))]"
                  : "w-full"
            )}
          >
            {children}
          </div>
          {serverMarkup && width === "wide" && <script dangerouslySetInnerHTML={{ __html: wideZoomScript }} />}
        </section>
      </div>
    </div>
  )
}

export { Workbench }

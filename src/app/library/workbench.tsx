"use client"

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
import { createPortal } from "react-dom"
import { useTheme } from "next-themes"
import { cn } from "cn"

import {
  ArrowUpRightIcon,
  CodeIcon,
  MonitorIcon,
  MonitorWideIcon,
  MoonIcon,
  SmartphoneIcon,
  SunIcon,
  TabletIcon,
} from "@/components/icons"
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
import { Separator } from "@/components/ui/separator"
import { StageThemeProvider } from "@/components/ui/stage-theme"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

import { labelRoom, rowStack } from "./demos/row"

type Width = "phone" | "tablet" | "full" | "wide"

// Wide is a 1440 desktop, scaled down to fit when the page is narrower.
const wideWidth = 1440

const maxWidths: Record<Width, number | undefined> = { phone: 390, tablet: 768, full: undefined, wide: wideWidth }

const isWidth = (value: unknown): value is Width =>
  value === "phone" || value === "tablet" || value === "full" || value === "wide"

// Chrome icons: 14px.
const icon = { className: "size-3.5" }

const noop = () => () => {}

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

// The stage toolbar: one centred cluster. The preview's theme, the widths,
// the code. Wide desktop shows only on pages that open at wide (App Shell),
// where it helps.
function Toolbar({
  dark,
  onDark,
  width,
  onWidth,
  wide,
  code,
}: {
  dark: boolean
  onDark: (dark: boolean) => void
  width: Width
  onWidth: (width: Width) => void
  wide: boolean
  code: ReactNode
}) {
  const themeLabel = dark ? "Preview in Day" : "Preview in Night"
  return (
    <div className="flex items-center justify-center gap-2">
      <Tip label={themeLabel}>
        <Button variant="ghost" size="icon-sm" aria-label={themeLabel} onClick={() => onDark(!dark)}>
          {dark ? <SunIcon {...icon} /> : <MoonIcon {...icon} />}
        </Button>
      </Tip>
      <Separator orientation="vertical" className="my-auto h-4" />
      <ToggleGroup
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
      <Separator orientation="vertical" className="my-auto h-4" />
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

// At wide: how far the frame (1440, plus the demo rows' name columns from
// 768) is zoomed down to fit the space its parent gives it (1 when it
// fits), kept up to date as that space changes.
function useWideZoom(frame: RefObject<HTMLDivElement | null>, wide: boolean) {
  const [zoom, setZoom] = useState(1)
  useLayoutEffect(() => {
    const el = frame.current
    const parent = el?.parentElement
    if (!wide || !el || !parent) return
    const update = () => {
      const rows = window.matchMedia("(min-width: 768px)").matches && el.querySelector("[data-slot=demo-row]")
      setZoom(Math.min(1, parent.clientWidth / (wideWidth + (rows ? 2 * labelRoom : 0))))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [frame, wide])
  return zoom
}

// The stage, with no box: the toolbar, then the demos, in the page's
// column. A width sets the demo's own width: the frame adds the demo rows'
// name columns (from 768) around it. At wide the frame is 1440 and zoomed
// down to fit; demos can answer it with in-data-[stage-width=wide]:
// classes. The preview's theme, when it differs from the page's, sets the
// names and demos in one block of that theme's page colour, with the
// panel's corner and 40 inside on every side, centred, the toolbar outside
// it; it passes the theme to the popups the demos open (StageThemeProvider).
// defaultWidth: as before (App Shell opens at wide). tall is kept on the
// API but has nothing to do now: with no box the stage always shows whole.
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
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const [previewDark, setPreviewDark] = useState<boolean | null>(null)
  const [width, setWidth] = useState<Width>(defaultWidth)
  const { frame, measure } = useFrameResize(width)
  const block = useRef<HTMLElement>(null)
  const zoom = useWideZoom(frame, width === "wide")

  // The page theme is only known in the browser; the server render stays Day.
  const pageDark = mounted && resolvedTheme === "dark"
  const dark = previewDark ?? pageDark
  const themed = mounted && dark !== pageDark
  const maxWidth = maxWidths[width]

  return (
    <div className="flex flex-1 flex-col">
      <Toolbar
        dark={dark}
        onDark={setPreviewDark}
        width={width}
        wide={defaultWidth === "wide"}
        onWidth={(next) => {
          measure()
          setWidth(next)
        }}
        code={<CodePopover file={file} code={code} previewHref={previewHref} />}
      />
      {/* Only the demos centre, so the toolbar never moves with them. */}
      <div className="flex flex-1 flex-col justify-center py-7">
        <section
          ref={block}
          aria-label="Preview"
          className={cn(
            "flex flex-col text-foreground",
            themed && cn(dark ? "dark" : "light", "mx-auto w-fit max-w-full rounded-panel bg-background p-10")
          )}
        >
          <div
            ref={frame}
            data-demo-stage=""
            data-stage-width={width}
            style={{ "--stage-max": maxWidth ? `${maxWidth}px` : undefined, zoom: width === "wide" ? zoom : undefined } as CSSProperties}
            className={cn(
              "mx-auto flex flex-col gap-6 [--stage-room:0px] md:has-[[data-slot=demo-row]]:[--stage-room:calc(2*(--spacing(40)+--spacing(6)))]",
              // In the block the empty column that balances the names
              // stays outside it, so its space is the same on every side.
              themed && "ms-0 md:has-[[data-slot=demo-row]]:-me-[calc(--spacing(40)+--spacing(6))]",
              rowStack,
              width === "wide"
                ? "w-[calc(var(--stage-max)+var(--stage-room))] shrink-0"
                : maxWidth
                  ? "w-full max-w-[calc(var(--stage-max)+var(--stage-room))]"
                  : "w-fit max-w-full"
            )}
          >
            <StageThemeProvider theme={themed ? (dark ? "dark" : "light") : null}>{children}</StageThemeProvider>
          </div>
        </section>
        {themed && <BlockBackdrop block={block} dark={dark} />}
      </div>
    </div>
  )
}

// Behind the panel's content, a copy of the block's colour and corner at
// the block's place, kept there as the panel scrolls or the block resizes.
// Where the panel's scroll fade crosses the block, the fade shows this,
// so the block fades into its own colour and never into the page's.
function BlockBackdrop({ block, dark }: { block: RefObject<HTMLElement | null>; dark: boolean }) {
  const [place, setPlace] = useState<{ panel: HTMLElement; area: CSSProperties; box: CSSProperties } | null>(null)

  useLayoutEffect(() => {
    const el = block.current
    const panel = el?.closest<HTMLElement>("[data-slot=app-shell-panel]")
    const viewport = el?.closest<HTMLElement>("[data-slot=scroll-progress-viewport]")
    if (!el || !panel || !viewport) return
    const update = () => {
      const a = el.getBoundingClientRect()
      const v = viewport.getBoundingClientRect()
      const b = panel.getBoundingClientRect()
      setPlace({
        panel,
        // Only inside the scrolling area, never behind the top row.
        area: { top: v.top - b.top - panel.clientTop, left: v.left - b.left - panel.clientLeft, width: v.width, height: v.height },
        box: { top: a.top - v.top, left: a.left - v.left, width: a.width, height: a.height },
      })
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    observer.observe(panel)
    viewport.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      viewport.removeEventListener("scroll", update)
    }
  }, [block])

  if (!place) return null
  return createPortal(
    <div aria-hidden="true" style={place.area} className="pointer-events-none absolute -z-1 overflow-hidden">
      <div style={place.box} className={cn(dark ? "dark" : "light", "absolute rounded-panel bg-background")} />
    </div>,
    place.panel
  )
}

export { Workbench }

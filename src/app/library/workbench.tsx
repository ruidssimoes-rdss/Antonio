"use client"

import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactElement,
  type RefObject,
  type ReactNode,
} from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import {
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  MonitorIcon,
  MonitorWideIcon,
  MoonIcon,
  PromptIcon,
  SmartphoneIcon,
  SunIcon,
  TabletIcon,
} from "@/components/icons"
import { AnimatedCopyCapture } from "@/components/ui/animated-icon"
import { useCopied } from "@/components/ui/copy-button"
import { Button, buttonVariants } from "@/components/ui/button"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { Separator } from "@/components/ui/separator"
import { Toggle } from "@/components/ui/toggle"
import { StageThemeProvider } from "@/components/ui/stage-theme"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

import { rowStack } from "./demos/row"

type Width = "phone" | "tablet" | "full" | "wide"

// Wide is a 1440 desktop, scaled down to fit when the preview is narrower.
const wideWidth = 1440

const maxWidths: Record<Width, number | undefined> = { phone: 390, tablet: 768, full: undefined, wide: wideWidth }

const isWidth = (value: unknown): value is Width =>
  value === "phone" || value === "tablet" || value === "full" || value === "wide"

// Chrome icons: 14px.
const icon = { className: "size-3.5" }

// The code panel's open or closed choice lives on <html data-code-panel>,
// set before paint by the Library layout, and in localStorage. It starts
// closed until someone opens it.
const codePanelKey = "antonio:code-panel"
const listeners = new Set<() => void>()

function codePanelOpen() {
  const root = document.documentElement
  if (root.dataset.codePanel === undefined) {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(codePanelKey)
    } catch {}
    root.dataset.codePanel = stored === "open" ? "open" : "closed"
  }
  return root.dataset.codePanel !== "closed"
}

function setCodePanelOpen(open: boolean) {
  const value = open ? "open" : "closed"
  document.documentElement.dataset.codePanel = value
  try {
    localStorage.setItem(codePanelKey, value)
  } catch {}
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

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

// The preview's own bar: its theme, its width, and the code toggle.
function PreviewBar({
  dark,
  onDark,
  width,
  onWidth,
  codeOpen,
}: {
  dark: boolean
  onDark: (dark: boolean) => void
  width: Width
  onWidth: (width: Width) => void
  codeOpen: boolean
}) {
  const themeLabel = dark ? "Preview in Day" : "Preview in Night"
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border px-3">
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
        <Tip label="Wide desktop, 1440">
          <ToggleGroupItem value="wide" aria-label="Wide desktop, 1440">
            <MonitorWideIcon {...icon} />
          </ToggleGroupItem>
        </Tip>
      </ToggleGroup>

      <Tip label={codeOpen ? "Hide code" : "Show code"}>
        <Toggle
          size="sm"
          aria-label="Code"
          pressed={codeOpen}
          onPressedChange={setCodePanelOpen}
          className="ml-auto"
        >
          <CodeIcon {...icon} />
        </Toggle>
      </Tip>
    </div>
  )
}

// From xl (1280) the panel sits still at the right; the preview slides over it.
// Once closed it is hidden and inert after the 300ms, so it leaves the tab
// order; opening shows it at once. Below xl it stacks under the preview and
// a closed panel is simply gone. The html attribute hides a closed panel
// before paint, so it never flashes open.
function CodePanel({
  previewHref,
  code,
  prompt,
  open,
}: {
  previewHref: string | null
  code: string
  prompt: string
  open: boolean
}) {
  const codeCopy = useCopied()
  const copied = codeCopy.copied
  const copy = () => codeCopy.copy(code)
  const copyLabel = copied ? "Copied" : "Copy code"
  const promptCopy = useCopied()
  const promptLabel = promptCopy.copied ? "Copied" : "Copy prompt"
  return (
    <section
      aria-label="Code"
      inert={!open}
      className="flex max-h-(--size-code-panel) min-h-0 flex-col border-t border-border bg-muted in-data-[code-panel=closed]:max-xl:hidden xl:absolute xl:inset-y-0 xl:right-0 xl:max-h-none xl:w-[42%] xl:border-t-0 xl:transition-[visibility] xl:duration-0 xl:in-data-[code-panel=closed]:invisible xl:in-data-[code-panel=closed]:delay-(--duration-move) motion-reduce:transition-none"
    >
      <div className="flex h-11 shrink-0 items-center gap-0.5 border-b border-border pr-3 pl-5">
        <h2 className="mr-auto text-sm font-medium">Code</h2>
        {previewHref && (
          <Tip label="Open in a new tab">
            <a
              href={previewHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Open in a new tab"
              className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
            >
              <ArrowUpRightIcon {...icon} />
            </a>
          </Tip>
        )}
        <Tip label={promptLabel}>
          <Button variant="ghost" size="icon-sm" aria-label={promptLabel} onClick={() => promptCopy.copy(prompt)}>
            {promptCopy.copied ? <CheckIcon {...icon} /> : <PromptIcon {...icon} />}
          </Button>
        </Tip>
        <Tip label={copyLabel}>
          <Button variant="ghost" size="icon-sm" aria-label={copyLabel} onClick={copy}>
            <AnimatedCopyCapture done={copied} {...icon} />
          </Button>
        </Tip>
      </div>
      {/* Soft wraps at the panel width: no sideways scroll. */}
      <ScrollProgress className="min-h-0 flex-1">
        <pre className="p-5 font-mono text-xs leading-5 wrap-anywhere whitespace-pre-wrap">
          <code>{code}</code>
        </pre>
      </ScrollProgress>
    </section>
  )
}

// The preview frame's width moves between phone, tablet and full over 300ms
// on the even curve, from its centre. Full is the demo's own width, so the
// frame is measured before and after the change and the width animated
// between the two; afterwards it is left to the layout again. Only on a
// change the user makes; reduced motion jumps.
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

// At wide: how far the 1440 frame is zoomed down to fit the space its
// parent gives it (1 when it fits), kept up to date as that space changes.
function useWideZoom(frame: RefObject<HTMLDivElement | null>, wide: boolean) {
  const [zoom, setZoom] = useState(1)
  useLayoutEffect(() => {
    const parent = frame.current?.parentElement
    if (!wide || !parent) return
    const update = () => {
      const styles = getComputedStyle(parent)
      const room = parent.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)
      setZoom(Math.min(1, room / wideWidth))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [frame, wide])
  return zoom
}

// One box: the preview at the left, the code at the right (about 42%).
// From xl (1280) it fills the window under the title row, leaving room for the
// Previous and Next row: 56 top bar, 40 top padding, 16 title, 28 gap above;
// 28 gap, 16 row and 24 bottom padding below. Never under 640px. Below xl the
// code stacks under the preview.
// The preview's theme puts .dark or .light on the preview alone, never on
// html, and passes it to the popups the demo opens (StageThemeProvider). Closing the code slides the preview over the panel to the full width
// (300ms, ease-in-out), with the Code toggle riding on its right edge.
// A null previewHref hides the Open in a new tab button. Copy prompt, next
// to Copy code, copies the prompt the page built from its own fields.
// tall: the box grows to its content instead (never under the same height),
// for a stage that should show whole, like the Reduced motion list.
// defaultWidth: the width the preview opens at (App Shell opens at wide).
// At wide the frame is 1440 and zoomed down to fit the preview; demos can
// answer it with in-data-[stage-width=wide]: classes.
function Workbench({
  previewHref,
  code,
  prompt,
  tall,
  defaultWidth = "full",
  children,
}: {
  previewHref: string | null
  tall?: boolean
  defaultWidth?: Width
  code: string
  prompt: string
  children: ReactNode
}) {
  const codeOpen = useSyncExternalStore(subscribe, codePanelOpen, () => false)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const [previewDark, setPreviewDark] = useState<boolean | null>(null)
  const [width, setWidth] = useState<Width>(defaultWidth)
  const { frame, measure } = useFrameResize(width)
  const zoom = useWideZoom(frame, width === "wide")

  // The page theme is only known in the browser, so the theme button and the
  // preview's class follow it after mount; the server render stays Day.
  const dark = previewDark ?? (mounted && resolvedTheme === "dark")
  const maxWidth = maxWidths[width]

  return (
    <div
      className={cn(
        "relative mt-7 flex flex-col overflow-hidden rounded-xl border border-border bg-background xl:flex-row",
        tall ? "xl:min-h-[max(var(--size-stage),calc(100dvh-var(--size-stage-offset)))]" : "xl:h-[max(var(--size-stage),calc(100dvh-var(--size-stage-offset)))]"
      )}
    >
      {/* From xl the preview sits over the code panel, its right edge a 1px
          line. Closed, it is 1px wider than the box, so that line tucks under
          the box's own border. The slide is only switched on after mount. */}
      <section
        aria-label="Preview"
        className={cn(
          "flex min-h-(--size-stage-min) min-w-0 flex-1 flex-col xl:relative xl:z-10 xl:min-h-0 xl:w-[58%] xl:flex-none xl:border-r xl:border-border xl:bg-background xl:in-data-[code-panel=closed]:w-[calc(100%+1px)]",
          mounted && "xl:transition-[width] xl:duration-move xl:ease-even motion-reduce:transition-none"
        )}
      >
        <PreviewBar
          dark={dark}
          onDark={setPreviewDark}
          width={width}
          onWidth={(next) => {
            measure()
            setWidth(next)
          }}
          codeOpen={codeOpen}
        />
        <ScrollProgress
          className={cn("min-h-0 flex-1 bg-background text-foreground", mounted && (dark ? "dark" : "light"))}
        >
          {/* Centred both ways when the demo is shorter than the preview;
              a taller demo starts at the top and scrolls. */}
          <div className="flex min-h-full flex-col p-10">
            <div
              ref={frame}
              data-stage-width={width}
              style={width === "wide" ? { width: wideWidth, zoom } : { maxWidth }}
              className={cn(
                "m-auto flex flex-col gap-6",
                rowStack,
                width === "wide" ? "shrink-0" : maxWidth ? "w-full" : "w-fit max-w-full"
              )}
            >
              <StageThemeProvider theme={mounted ? (dark ? "dark" : "light") : null}>{children}</StageThemeProvider>
            </div>
          </div>
        </ScrollProgress>
      </section>
      <CodePanel previewHref={previewHref} code={code} prompt={prompt} open={codeOpen} />
    </div>
  )
}

export { Workbench }

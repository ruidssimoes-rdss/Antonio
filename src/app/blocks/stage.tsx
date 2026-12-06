"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactElement } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { ArrowUpRightIcon, CheckIcon, MonitorIcon, MoonIcon, SunIcon } from "@/components/icons"
import { PromptIcon, SmartphoneIcon, TabletIcon } from "@/components/site-icons"
import { Button, buttonVariants } from "@/components/ui/button"
import { useCopied } from "@/components/ui/copy-button"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { StageThemeProvider } from "@/components/ui/stage-theme"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { PageTransition } from "@/app/page-transition"

import { getBlock } from "./blocks"

// A block shows in a frame of its own (/blocks/<slug>/preview), so its
// breakpoints answer the frame's width, not the window's: at Phone the App
// Shell's sidebar and right panel are Sheets, as on a real phone. The page
// and the frame talk by message: the page sends the theme and the state, the
// frame says when it is ready and when the block moved to another state.

type Theme = "dark" | "light"
type Width = "phone" | "tablet" | "full"

type ToFrame = { type: "antonio-block"; theme: Theme; state?: string }
type FromFrame = { type: "antonio-block-ready" } | { type: "antonio-block-state"; state: string }

const widths: Record<Width, string> = { phone: "390px", tablet: "768px", full: "100%" }

const icon = { className: "size-3.5" }

const noop = () => () => {}

function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// A block in a frame scrolls only inside the frame. The browser's own
// scrollIntoView also scrolls every page around the frame, so a block that
// brings a row into view as it opens (Command palette, Reconciliation)
// would pull the Blocks overview, or a block's own page, down to it.
function keepScrollInFrame() {
  if (window.parent === window) return
  Element.prototype.scrollIntoView = function (options?: boolean | ScrollIntoViewOptions) {
    const block = typeof options === "object" ? (options.block ?? "start") : options === false ? "end" : "start"
    const inline = typeof options === "object" ? (options.inline ?? "nearest") : "nearest"
    const shift = (near: number, far: number, boxNear: number, boxFar: number, align: ScrollLogicalPosition) =>
      align === "center"
        ? (near + far) / 2 - (boxNear + boxFar) / 2
        : align === "end"
          ? far - boxFar
          : align === "nearest"
            ? near < boxNear
              ? near - boxNear
              : far > boxFar
                ? far - boxFar
                : 0
            : near - boxNear
    for (let box = this.parentElement; box; box = box.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(box)
      const scrollsY = box.scrollHeight > box.clientHeight && /auto|scroll/.test(overflowY)
      const scrollsX = box.scrollWidth > box.clientWidth && /auto|scroll/.test(overflowX)
      if (!scrollsY && !scrollsX) continue
      const row = this.getBoundingClientRect()
      const area = box.getBoundingClientRect()
      if (scrollsY) box.scrollTop += shift(row.top, row.bottom, area.top, area.bottom, block)
      if (scrollsX) box.scrollLeft += shift(row.left, row.right, area.left, area.right, inline)
    }
  }
}

function isFromFrame(data: unknown): data is FromFrame {
  return typeof data === "object" && data !== null && "type" in data && typeof data.type === "string" && data.type.startsWith("antonio-block-")
}

function isToFrame(data: unknown): data is ToFrame {
  return typeof data === "object" && data !== null && "type" in data && data.type === "antonio-block"
}

// Inside the frame: the block, in the theme and state the page asks for.
// Until the first message it keeps its first paint hidden, so a Night page
// never shows a Day flash.
function BlockFrame({ slug }: { slug: string }) {
  const block = getBlock(slug)
  const [theme, setTheme] = useState<Theme | null>(null)
  const [state, setState] = useState<string | undefined>(undefined)

  useLayoutEffect(() => {
    keepScrollInFrame()
    const params = new URLSearchParams(window.location.search)
    const asked = params.get("theme")
    // Read once before paint from the frame's own address.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(asked === "dark" ? "dark" : "light")
    setState(params.get("state") ?? undefined)
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || !isToFrame(event.data)) return
      setTheme(event.data.theme)
      setState(event.data.state)
    }
    window.addEventListener("message", onMessage)
    window.parent?.postMessage({ type: "antonio-block-ready" } satisfies FromFrame, window.location.origin)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  if (!block) return null
  const { Block } = block

  return (
    <div className={cn("h-dvh overflow-auto bg-background text-foreground", theme ?? "invisible")}>
      <StageThemeProvider theme={theme}>
        {/* The block mounts once the address is read (before paint), so it
            opens on the state it was asked for: Pricing on Yearly shows the
            yearly prices still, with no roll from the monthly ones. */}
        {theme && (
          <Block
            state={state}
            onStateChange={(next) => {
              setState(next)
              window.parent?.postMessage({ type: "antonio-block-state", state: next } satisfies FromFrame, window.location.origin)
            }}
          />
        )}
      </StageThemeProvider>
    </div>
  )
}

// The stage's bar: theme, width and, for a block with states, its states.
// The bar answers its own width: the states sit in a Segmented Control
// where their labels fit side by side, and in a Select where they would not
// (a phone), so no two labels ever touch.
function StageBar({
  dark,
  onDark,
  width,
  onWidth,
  states,
  state,
  onState,
  previewHref,
}: {
  dark: boolean
  onDark: (dark: boolean) => void
  width: Width
  onWidth: (width: Width) => void
  states?: { value: string; label: string }[]
  state?: string
  onState: (state: string) => void
  previewHref: string
}) {
  const themeLabel = dark ? "Preview in Day" : "Preview in Night"
  return (
    <div className="@container/stage-bar flex h-11 shrink-0 items-center gap-2 border-b border-border px-3">
      <Tip label={themeLabel}>
        <Button variant="ghost" size="icon-sm" aria-label={themeLabel} onClick={() => onDark(!dark)}>
          {dark ? <SunIcon {...icon} /> : <MoonIcon {...icon} />}
        </Button>
      </Tip>
      {/* Below 768 every width is the phone's own, so the widths hide. */}
      <Separator orientation="vertical" className="my-auto h-4 max-md:hidden" />
      <ToggleGroup
        className="max-md:hidden"
        aria-label="Preview width"
        size="sm"
        spacing={0.5}
        value={[width]}
        onValueChange={(value) => {
          const picked = value[0]
          if (picked === "phone" || picked === "tablet" || picked === "full") onWidth(picked)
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
      </ToggleGroup>
      {states && state && (
        <>
          <Separator orientation="vertical" className="my-auto h-4" />
          <SegmentedControl size="sm" aria-label="State" value={state} onValueChange={onState} className="hidden @lg/stage-bar:grid">
            {states.map((each) => (
              <SegmentedControlItem key={each.value} value={each.value}>
                {each.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <Select items={states} value={state} onValueChange={(value) => value && onState(value)}>
            <SelectTrigger size="sm" aria-label="State" className="@lg/stage-bar:hidden">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {states.map((each) => (
                <SelectItem key={each.value} value={each.value}>
                  {each.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      )}
      <Tip label="Open in a new tab">
        <a
          href={previewHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Open in a new tab"
          className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "ml-auto")}
        >
          <ArrowUpRightIcon {...icon} />
        </a>
      </Tip>
    </div>
  )
}

type Neighbour = { href: string; name: string }

// One block page: the title row (name / description), the stage across the
// content width, the block's one file with Copy and Copy prompt, then the
// previous and next blocks. Option (Alt) with the arrows walks the list.
function BlockView({
  slug,
  name,
  description,
  file,
  code,
  prompt,
  prev,
  next,
}: {
  slug: string
  name: string
  description: string
  file: string
  code: string
  prompt: string
  prev: Neighbour
  next: Neighbour
}) {
  const router = useRouter()
  const block = getBlock(slug)
  const states = block?.states
  const frame = useRef<HTMLIFrameElement>(null)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const [stageDark, setStageDark] = useState<boolean | null>(null)
  const [width, setWidth] = useState<Width>("full")
  const [state, setState] = useState(states?.[0]?.value)
  const [ready, setReady] = useState(false)
  const promptCopy = useCopied()
  const dark = stageDark ?? (mounted && resolvedTheme === "dark")
  const theme: Theme = dark ? "dark" : "light"
  const previewHref = `/blocks/${slug}/preview`

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return
      event.preventDefault()
      router.push(event.key === "ArrowLeft" ? prev.href : next.href)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [router, prev.href, next.href])

  // The frame says it is ready and when its block moved on by itself.
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      if (!isFromFrame(event.data)) return
      if (event.data.type === "antonio-block-ready") setReady(true)
      else setState(event.data.state)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  // Theme and state go to the frame whenever either changes, and once it is ready.
  useEffect(() => {
    if (!ready) return
    frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme, state } satisfies ToFrame, window.location.origin)
  }, [ready, theme, state])

  // The first address carries the theme and state, so the frame paints right.
  const [src] = useState(() => {
    const params = new URLSearchParams()
    if (state) params.set("state", state)
    return params.toString() ? `${previewHref}?${params}` : previewHref
  })
  const frameSrc = mounted ? `${src}${src.includes("?") ? "&" : "?"}theme=${theme}` : undefined
  const [firstSrc, setFirstSrc] = useState<string | undefined>(undefined)
  if (frameSrc && !firstSrc) setFirstSrc(frameSrc)

  return (
    <PageTransition key={slug}>
      <div data-page-content className="flex flex-col">
        <h1 className="truncate text-sm" title={`${name} / ${description}`}>
          <span className="font-medium text-foreground">{name}</span>
          <span className="mx-2 text-muted-foreground">/</span>
          <span className="text-muted-foreground">{description}</span>
        </h1>

        <section
          aria-label="Preview"
          className="mt-7 flex h-[max(var(--size-stage-block),calc(100dvh-var(--size-stage-offset)))] flex-col overflow-hidden rounded-xl border border-border bg-background"
        >
          <StageBar
            dark={dark}
            onDark={setStageDark}
            width={width}
            onWidth={setWidth}
            states={states}
            state={state}
            onState={setState}
            previewHref={previewHref}
          />
          <div className={cn("flex min-h-0 flex-1 justify-center", mounted && theme, width !== "full" && "bg-muted")}>
            {firstSrc && (
              <iframe
                ref={frame}
                src={firstSrc}
                title={`${name} preview`}
                style={{ width: widths[width] }}
                className={cn(
                  "h-full max-w-full bg-background [transition:width_var(--duration-move)_var(--ease-even),opacity_var(--duration-quick)_var(--ease-drum)] motion-reduce:transition-none",
                  width !== "full" && "border-x border-border",
                  ready ? "opacity-100" : "opacity-0"
                )}
              />
            )}
          </div>
        </section>

        <CodeBlock className="mt-7">
          <CodeBlockHeader>
            <CodeBlockTitle>{file}</CodeBlockTitle>
            <CodeBlockActions>
              <Tip label={promptCopy.copied ? "Copied" : "Copy prompt"}>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={promptCopy.copied ? "Copied" : "Copy prompt"}
                  onClick={() => promptCopy.copy(prompt)}
                >
                  {promptCopy.copied ? <CheckIcon /> : <PromptIcon />}
                </Button>
              </Tip>
              <CodeBlockCopyButton value={code} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers className="max-h-(--size-code-block) text-xs">
            {code}
          </CodeBlockContent>
        </CodeBlock>

        <nav aria-label="Blocks" className="mt-7 flex items-center justify-between gap-4 text-sm">
          <Link href={prev.href} rel="prev" className="rounded-md text-muted-foreground hover:text-foreground">
            ‹ {prev.name}
          </Link>
          <Link href={next.href} rel="next" className="rounded-md text-muted-foreground hover:text-foreground">
            {next.name} ›
          </Link>
        </nav>
      </div>
    </PageTransition>
  )
}

export { BlockFrame, BlockView }

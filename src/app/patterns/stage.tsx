"use client"

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactElement } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { ArrowUpRightIcon, MoonIcon, SunIcon } from "@/components/icons"
import { Button, buttonVariants } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { StageThemeProvider } from "@/components/ui/stage-theme"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { getScreen } from "./screens"

// A worked screen shows in a frame of its own (/patterns/<slug>/preview),
// as a block does, so App Shell answers the frame's width, not the
// window's. The page sends the theme and which version to show (before or
// after the rules); the frame says when it is ready.

type Theme = "dark" | "light"
type Version = "before" | "after"

type ToFrame = { type: "antonio-pattern"; theme: Theme; version: Version }
type FromFrame = { type: "antonio-pattern-ready" }

const icon = { className: "size-3.5" }
const noop = () => () => {}

function isToFrame(data: unknown): data is ToFrame {
  return typeof data === "object" && data !== null && "type" in data && data.type === "antonio-pattern"
}

function isFromFrame(data: unknown): data is FromFrame {
  return typeof data === "object" && data !== null && "type" in data && data.type === "antonio-pattern-ready"
}

function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// Inside the frame: the screen, in the theme and version the page asks for.
// Its first paint stays hidden until the address is read, so a Night page
// never shows a Day flash. Each version keeps its own state while the other
// shows.
function PatternFrame({ slug }: { slug: string }) {
  const screen = getScreen(slug)
  const [theme, setTheme] = useState<Theme | null>(null)
  const [version, setVersion] = useState<Version>("after")

  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search)
    // Read once before paint from the frame's own address.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(params.get("theme") === "dark" ? "dark" : "light")
    setVersion(params.get("version") === "before" ? "before" : "after")
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || !isToFrame(event.data)) return
      setTheme(event.data.theme)
      setVersion(event.data.version)
    }
    window.addEventListener("message", onMessage)
    window.parent?.postMessage({ type: "antonio-pattern-ready" } satisfies FromFrame, window.location.origin)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  if (!screen) return null
  const { Before, After } = screen

  return (
    <div className={cn("h-dvh overflow-hidden bg-background text-foreground", theme ?? "invisible")}>
      <StageThemeProvider theme={theme}>
        {theme && (
          <>
            <div className={cn("h-full", version !== "before" && "hidden")}>
              <Before />
            </div>
            <div className={cn("h-full", version !== "after" && "hidden")}>
              <After />
            </div>
          </>
        )}
      </StageThemeProvider>
    </div>
  )
}

// On the page: the bar (Before and After, the stage's theme, open in a new
// tab) over the frame, as tall as the blocks' stage.
function PatternStage({ slug, name }: { slug: string; name: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const [stageDark, setStageDark] = useState<boolean | null>(null)
  const [version, setVersion] = useState<Version>("after")
  const [ready, setReady] = useState(false)
  const dark = stageDark ?? (mounted && resolvedTheme === "dark")
  const theme: Theme = dark ? "dark" : "light"
  const previewHref = `/patterns/${slug}/preview`
  const themeLabel = dark ? "Preview in Day" : "Preview in Night"

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      if (isFromFrame(event.data)) setReady(true)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    if (!ready) return
    frame.current?.contentWindow?.postMessage({ type: "antonio-pattern", theme, version } satisfies ToFrame, window.location.origin)
  }, [ready, theme, version])

  // The first address carries the theme, so the frame paints right.
  const frameSrc = mounted ? `${previewHref}?theme=${theme}` : undefined
  const [firstSrc, setFirstSrc] = useState<string | undefined>(undefined)
  if (frameSrc && !firstSrc) setFirstSrc(frameSrc)

  return (
    <section
      aria-label={`${name} preview`}
      className="flex h-[max(var(--size-stage-block),calc(100dvh-var(--size-stage-offset)))] flex-col overflow-hidden rounded-xl border border-border bg-background"
    >
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border px-3">
        <Tip label={themeLabel}>
          <Button variant="ghost" size="icon-sm" aria-label={themeLabel} onClick={() => setStageDark(!dark)}>
            {dark ? <SunIcon {...icon} /> : <MoonIcon {...icon} />}
          </Button>
        </Tip>
        <SegmentedControl
          size="sm"
          aria-label={`${name}: before or after the rules`}
          value={version}
          onValueChange={(value) => setVersion(value === "before" ? "before" : "after")}
        >
          <SegmentedControlItem value="before">Before</SegmentedControlItem>
          <SegmentedControlItem value="after">After</SegmentedControlItem>
        </SegmentedControl>
        <Tip label="Open in a new tab">
          <a
            href={`${previewHref}?version=${version}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Open in a new tab"
            className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "ml-auto")}
          >
            <ArrowUpRightIcon {...icon} />
          </a>
        </Tip>
      </div>
      <div className={cn("flex min-h-0 flex-1", mounted && theme)}>
        {firstSrc && (
          <iframe
            ref={frame}
            src={firstSrc}
            title={`${name}, ${version === "before" ? "before" : "after"} the rules`}
            className={cn(
              "h-full w-full bg-background [transition:opacity_var(--duration-quick)_var(--ease-drum)] motion-reduce:transition-none",
              ready ? "opacity-100" : "opacity-0"
            )}
          />
        )}
      </div>
    </section>
  )
}

export { PatternFrame, PatternStage }

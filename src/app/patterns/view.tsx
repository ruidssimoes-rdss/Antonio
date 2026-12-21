"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactElement } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { ArrowUpRightIcon, CheckIcon, MonitorIcon, MoonIcon, SunIcon } from "@/components/icons"
import { PromptIcon, SmartphoneIcon, TabletIcon } from "@/components/site-icons"
import { Button, buttonVariants } from "@/components/ui/button"
import { useCopied } from "@/components/ui/copy-button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { DetailHead } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { PageFoot } from "@/app/foundations/page-foot"

import { buildTwice, ruleAnchor, rules as allRules, type Note, type Stage } from "./patterns"

// One pattern page: the quiet line (the caption), the screen live in a
// frame with its notes pinned on it, then the notes in order with their
// rules, and beside them where to start, what to test it with and the
// prompt for an agent. Option (Alt) with the arrows walks the list.

type Theme = "dark" | "light"
type Version = "before" | "after"
type Width = "phone" | "tablet" | "full"
type Neighbour = { href: string; name: string }
type Pin = { n: number; x: number; y: number }

const icon = { className: "size-3.5" }
const noop = () => () => {}
const widths: Record<Width, string> = { phone: "390px", tablet: "768px", full: "100%" }

function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// The element in the frame whose own text is `text`: visible, inside the
// frame's window, and the deepest such element (a button, not the row
// around it). The first one in the document wins.
function findTarget(doc: Document, text: string) {
  const view = doc.defaultView
  if (!view) return null
  const width = view.innerWidth
  const height = view.innerHeight
  const matches = [...doc.body.querySelectorAll<HTMLElement>("*")].filter((element) => {
    if (element.textContent?.trim() !== text) return false
    const box = element.getBoundingClientRect()
    if (box.width === 0 || box.height === 0) return false
    if (box.bottom < 0 || box.top > height || box.right < 0 || box.left > width) return false
    return view.getComputedStyle(element).visibility !== "hidden"
  })
  return matches.find((element) => !matches.some((other) => other !== element && element.contains(other))) ?? null
}

// Pins sit just before their element, centred on its first line, kept 10
// inside the frame, so they never cover what they point at.
function measure(frame: HTMLIFrameElement | null, notes: Note[]): Pin[] {
  const doc = frame?.contentDocument
  if (!frame || !doc?.body) return []
  const width = frame.clientWidth
  const height = frame.clientHeight
  const pins: Pin[] = []
  notes.forEach((note, index) => {
    const target = findTarget(doc, note.target)
    if (!target) return
    const box = target.getBoundingClientRect()
    const clamp = (value: number, max: number) => Math.min(Math.max(value, 10), max - 10)
    pins.push({ n: index + 1, x: clamp(box.left - 14, width), y: clamp(box.top + Math.min(box.height, 32) / 2, height) })
  })
  return pins
}

function RuleLinks({ rules }: { rules: number[] }) {
  return (
    <span className="text-xs text-muted-foreground">
      {rules.map((number, index) => (
        <span key={number}>
          {index > 0 && ", "}
          {/* The whole "Rule 2" is the link, 24 tall with a mouse, 44 by touch. */}
          <Link
            href={`/patterns/rules#${ruleAnchor(allRules.find((rule) => rule.number === number) ?? { title: "" })}`}
            className="relative rounded-xs tabular-nums after:absolute after:-inset-x-1 after:-inset-y-3.5 hover:text-foreground pointer-fine:after:-inset-x-0.5 pointer-fine:after:-inset-y-1"
          >
            Rule {number}
          </Link>
        </span>
      ))}
    </span>
  )
}

function Badge({ n, active }: { n: number; active: boolean }) {
  return (
    <span
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full text-xs tabular-nums transition-colors duration-quick ease-even",
        active ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
      )}
    >
      {n}
    </span>
  )
}

function PatternView({
  slug,
  name,
  caption,
  stage,
  notes,
  start,
  startName,
  pieces,
  test,
  prompt,
  prev,
  next,
}: {
  slug: string
  name: string
  caption: string
  stage: Stage
  notes: Note[]
  start: string
  startName: string
  pieces: { slug: string; name: string }[]
  test: string[]
  prompt: string
  prev: Neighbour
  next: Neighbour
}) {
  const router = useRouter()
  const frame = useRef<HTMLIFrameElement>(null)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const [stageDark, setStageDark] = useState<boolean | null>(null)
  const [width, setWidth] = useState<Width>("full")
  const [version, setVersion] = useState<Version>("after")
  const [ready, setReady] = useState(false)
  const [pins, setPins] = useState<Pin[]>([])
  const [active, setActive] = useState<number | null>(null)
  const promptCopy = useCopied()
  const dark = stageDark ?? (mounted && resolvedTheme === "dark")
  const theme: Theme = dark ? "dark" : "light"
  const worked = stage.kind === "worked"
  const previewHref = worked ? `/patterns/${stage.slug}/preview` : `/blocks/${stage.slug}/preview`
  const showPins = !worked || version === "after"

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

  // The frame says when it is ready; theme, version and state follow.
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      const data: unknown = event.data
      if (typeof data !== "object" || data === null || !("type" in data)) return
      if (data.type === "antonio-pattern-ready" || data.type === "antonio-block-ready") setReady(true)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    if (!ready) return
    const message = worked
      ? { type: "antonio-pattern", theme, version }
      : { type: "antonio-block", theme, state: stage.kind === "block" ? stage.state : undefined }
    frame.current?.contentWindow?.postMessage(message, window.location.origin)
  }, [ready, theme, version, worked, stage])

  // Pins follow the screen: measured again on any change inside the frame,
  // a scroll in it, or a new frame size, once per frame.
  const remeasure = useCallback(() => setPins(measure(frame.current, notes)), [notes])
  useEffect(() => {
    if (!ready) return
    const doc = frame.current?.contentDocument
    const view = frame.current?.contentWindow
    if (!doc?.body || !view) return
    let queued = 0
    const queue = () => {
      if (queued) return
      queued = view.requestAnimationFrame(() => {
        queued = 0
        remeasure()
      })
    }
    queue()
    const settle = [150, 400, 800].map((delay) => window.setTimeout(queue, delay))
    const mutations = new MutationObserver(queue)
    mutations.observe(doc.body, { subtree: true, childList: true, attributes: true, characterData: true })
    const size = new ResizeObserver(queue)
    if (frame.current) size.observe(frame.current)
    doc.addEventListener("scroll", queue, true)
    view.addEventListener("resize", queue)
    return () => {
      settle.forEach((id) => window.clearTimeout(id))
      if (queued) view.cancelAnimationFrame(queued)
      mutations.disconnect()
      size.disconnect()
      doc.removeEventListener("scroll", queue, true)
      view.removeEventListener("resize", queue)
    }
  }, [ready, remeasure])

  // The first address carries the theme, version and state, so the frame paints right.
  const [firstSrc, setFirstSrc] = useState<string | undefined>(undefined)
  if (mounted && !firstSrc) {
    const params = new URLSearchParams({ theme })
    if (stage.kind === "block" && stage.state) params.set("state", stage.state)
    setFirstSrc(`${previewHref}?${params}`)
  }

  const themeLabel = dark ? "Preview in Day" : "Preview in Night"
  const pointTo = (n: number) => {
    setActive(n)
    document.getElementById(`note-${n}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" })
  }

  return (
    <PageTransition key={slug}>
      <div data-page-content className="flex flex-col">
        <DetailHead title={name}>{caption}</DetailHead>

        <section
          aria-label="Preview"
          className="cloth-frame flex h-[max(var(--size-stage-block),calc(100dvh-var(--size-stage-offset)))] flex-col max-md:h-[70dvh]"
        >
          <div className="flex h-10 shrink-0 items-center gap-2 px-2">
            <Tip label={themeLabel}>
              <Button variant="ghost" size="icon-sm" aria-label={themeLabel} onClick={() => setStageDark(!dark)}>
                {dark ? <SunIcon {...icon} /> : <MoonIcon {...icon} />}
              </Button>
            </Tip>
            <Separator orientation="vertical" className="my-auto h-4 max-md:hidden" />
            <ToggleGroup
              className="max-md:hidden"
              aria-label="Preview width"
              size="sm"
              spacing={0.5}
              value={[width]}
              onValueChange={(value) => {
                const picked = value[0]
                if (picked === "phone" || picked === "tablet" || picked === "full") setWidth(picked)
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
            {worked && (
              <>
                <Separator orientation="vertical" className="my-auto h-4" />
                <SegmentedControl
                  size="sm"
                  aria-label={`${name}: before or after the rules`}
                  value={version}
                  onValueChange={(value) => setVersion(value === "before" ? "before" : "after")}
                >
                  <SegmentedControlItem value="before">Before</SegmentedControlItem>
                  <SegmentedControlItem value="after">After</SegmentedControlItem>
                </SegmentedControl>
              </>
            )}
            <Tip label="Open in a new tab">
              <a
                href={worked ? `${previewHref}?version=${version}` : previewHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Open in a new tab"
                className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "ml-auto")}
              >
                <ArrowUpRightIcon {...icon} />
              </a>
            </Tip>
          </div>
          <div className={cn("flex min-h-0 flex-1 justify-center overflow-hidden rounded-xl border border-dashed border-(--cloth-dash) bg-background", mounted && theme, width !== "full" && "bg-muted")}>
            <div className="relative h-full max-w-full" style={{ width: widths[width] }}>
              {/* The pins come before the preview in the tab order, so the
                  keyboard reaches them before the preview's own controls. */}
              {showPins &&
                pins.map((pin) => (
                  <button
                    key={pin.n}
                    type="button"
                    aria-label={`Note ${pin.n}`}
                    onClick={() => pointTo(pin.n)}
                    onPointerEnter={() => setActive(pin.n)}
                    onPointerLeave={() => setActive(null)}
                    onFocus={() => setActive(pin.n)}
                    onBlur={() => setActive(null)}
                    style={{ left: pin.x, top: pin.y }}
                    className={cn(
                      "absolute z-10 flex size-6 -translate-1/2 items-center justify-center rounded-full text-xs tabular-nums ring-3 ring-background transition-colors duration-quick ease-even after:absolute after:-inset-2.5 pointer-fine:after:hidden",
                      active === pin.n ? "bg-primary text-primary-foreground" : "bg-foreground text-background"
                    )}
                  >
                    {pin.n}
                  </button>
                ))}
              {firstSrc && (
                <iframe
                  ref={frame}
                  src={firstSrc}
                  title={`${name} preview`}
                  className={cn(
                    "h-full w-full bg-background [transition:opacity_var(--duration-quick)_var(--ease-drum)] motion-reduce:transition-none",
                    width !== "full" && "border-x border-border",
                    ready ? "opacity-100" : "opacity-0"
                  )}
                />
              )}
            </div>
          </div>
        </section>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_var(--size-aside)]">
          <section aria-labelledby="pattern-notes">
            <h2 id="pattern-notes" className="text-[length:var(--text-section)] leading-(--text-section--line-height) font-medium tracking-(--text-section--letter-spacing)">
              What it does, and why
            </h2>
            {worked && <p className="mt-1 text-sm text-muted-foreground">Changes from Before, pinned on After.</p>}
            <ol className="mt-4 flex flex-col">
              {notes.map((note, index) => {
                const n = index + 1
                return (
                  <li
                    key={n}
                    id={`note-${n}`}
                    onPointerEnter={() => setActive(n)}
                    onPointerLeave={() => setActive(null)}
                    className={cn(
                      "flex scroll-mt-16 gap-3 rounded-md px-2.5 py-2.5 transition-colors duration-quick ease-even",
                      active === n && "bg-muted"
                    )}
                  >
                    <Badge n={n} active={active === n} />
                    <span className="flex flex-col gap-0.5">
                      <span className="text-sm">{note.text}</span>
                      {note.rules.length > 0 && <RuleLinks rules={note.rules} />}
                    </span>
                  </li>
                )
              })}
            </ol>
          </section>

          <div className="flex flex-col gap-8">
            <section aria-labelledby="pattern-start">
              <h2 id="pattern-start" className="text-[length:var(--text-section)] leading-(--text-section--line-height) font-medium tracking-(--text-section--letter-spacing)">
                Start from
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                <Link href={`/blocks/${start}`} className="text-foreground underline-offset-4 hover:underline">
                  {startName}
                </Link>
                , made of{" "}
                {pieces.map((piece, index) => (
                  <span key={piece.slug}>
                    {index > 0 && (index === pieces.length - 1 ? " and " : ", ")}
                    <Link href={`/library/${piece.slug}`} className="underline-offset-4 hover:text-foreground hover:underline">
                      {piece.name}
                    </Link>
                  </span>
                ))}
                .
              </p>
            </section>

            <section aria-labelledby="pattern-test">
              <h2 id="pattern-test" className="text-[length:var(--text-section)] leading-(--text-section--line-height) font-medium tracking-(--text-section--letter-spacing)">
                Test it with
              </h2>
              <RuleLinks rules={[buildTwice]} />
              <ul className="mt-2 flex flex-col gap-1.5">
                {test.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-quiet-foreground" />
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="pattern-prompt" className="rounded-md border border-border">
              <div className="flex h-9 items-center border-b border-border pr-1.5 pl-3">
                <h2 id="pattern-prompt" className="text-xs text-muted-foreground">
                  Prompt for your agent
                </h2>
                <Tip label={promptCopy.copied ? "Copied" : "Copy prompt"}>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    className="relative ml-auto after:absolute after:-inset-3 pointer-fine:after:-inset-0.5"
                    aria-label={promptCopy.copied ? "Copied" : "Copy prompt"}
                    onClick={() => promptCopy.copy(prompt)}
                  >
                    {promptCopy.copied ? <CheckIcon /> : <PromptIcon />}
                  </Button>
                </Tip>
              </div>
              <p className="p-3 font-mono text-xs leading-5 whitespace-pre-wrap text-secondary-foreground">
                {/* Six lines show; Copy takes the whole prompt. */}
                <span className="block max-h-30 overflow-hidden">{prompt}</span>
              </p>
            </section>
          </div>
        </div>

        <PageFoot label="Patterns" prev={prev} next={next} className="mt-10" />
      </div>
    </PageTransition>
  )
}

export { PatternView }

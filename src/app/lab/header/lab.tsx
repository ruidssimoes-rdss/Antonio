"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { LibraryOverview } from "@/app/library/overview"
import { PieceSearch, type SearchPiece } from "@/components/piece-search"
import { sections } from "@/components/site-header-bar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"

type Version = "a" | "b" | "c"

const versions: { version: Version; name: string; note: string }[] = [
  { version: "a", name: "A, tidied as is", note: "Wordmark left, sections centred, search and theme right, full bleed." },
  { version: "b", name: "B, contained", note: "The same parts on the page content's width." },
  { version: "c", name: "C, grouped", note: "Wordmark and sections together on the left, search and theme right, contained." },
]

// The page content's column, the same as the Library overview's main.
const column = "mx-auto w-full max-w-[calc(1280px+3rem)] px-6"

// The section switch as in the live header (dock, fluid hover, names on
// touch), its segments 22 tall so the dock is 28 like every other control.
// The lab sits in the Library, so Library is the current section.
function Dock({ className }: { className?: string }) {
  const selected = useFluidHover<HTMLElement>({
    follow: "[aria-current=page]",
    duration: "var(--duration-move)",
    fade: false,
    mark: "selected",
  })
  const hover = useFluidHover<HTMLElement>({ rows: "a", axis: "x" })
  const dock = useMergedRefs(selected, hover)

  return (
    <nav
      ref={dock}
      aria-label="Sections"
      className={cn("flex h-7 items-center gap-0.5 rounded-lg border border-border p-0.5", className)}
    >
      <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
      <span aria-hidden="true" data-fluid-mark="selected" className={cn(fluidMark, "bg-selected")} />
      {sections.map(({ href, name, hint, Icon }) => (
        <Tooltip key={href}>
          <TooltipTrigger
            render={
              <Link
                href={href}
                aria-label={name}
                aria-current={href === "/library" ? "page" : undefined}
                className="group relative inline-flex h-[22px] min-w-6 items-center justify-center gap-1.5 rounded-[min(var(--radius-md),12px)] px-2.5 text-foreground"
              >
                <Icon className="size-3.5" />
                <span
                  aria-hidden="true"
                  className="hidden text-sm [@media(hover:none)]:group-aria-[current=page]:inline [@media(hover:none)]:sm:inline"
                >
                  {name}
                </span>
              </Link>
            }
          />
          <TooltipContent hint={hint}>{name}</TooltipContent>
        </Tooltip>
      ))}
    </nav>
  )
}

// 56 tall with its edge, every control 28, gaps of 8 (16 between the
// wordmark and the sections in C). The bottom edge shows only once the page
// under it scrolls, a 150 fade.
function LabHeader({
  version,
  scrolled,
  pieces,
  hotkey,
}: {
  version: Version
  scrolled: boolean
  pieces: SearchPiece[]
  hotkey: boolean
}) {
  const wordmark = (
    <Link data-lab="wordmark" href="/" className="inline-flex h-7 items-center rounded-md text-sm font-medium">
      António
    </Link>
  )
  const right = (
    <div className="ml-auto flex items-center gap-2">
      <PieceSearch pieces={pieces} hotkey={hotkey} />
      <ThemeToggle />
    </div>
  )

  return (
    <header
      data-lab-header
      data-scrolled={scrolled || undefined}
      className="sticky top-0 z-40 h-14 border-b border-transparent bg-background transition-[border-color] duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none"
    >
      <div className={cn("relative flex h-full items-center gap-2", version === "a" ? "px-6" : column)}>
        {version === "c" ? (
          <div className="flex items-center gap-4">
            {wordmark}
            <Dock />
          </div>
        ) : (
          <>
            {wordmark}
            <Dock className="absolute left-1/2 -translate-x-1/2" />
          </>
        )}
        {right}
      </div>
    </header>
  )
}

type Numbers = Record<string, string>

// Reads the header and the page under it, so the caption prints what is on
// screen at this window width.
function measure(frame: HTMLElement): Numbers {
  const box = (selector: string) => frame.querySelector(selector)?.getBoundingClientRect()
  const header = box("[data-lab-header]")
  const wordmark = box("[data-lab=wordmark]")
  const dock = box("nav[aria-label=Sections]")
  const search = [...frame.querySelectorAll("header button")]
    .find((button) => button.getBoundingClientRect().width > 0 && button.textContent?.includes("Search"))
    ?.getBoundingClientRect()
  const toggle = box("header button[aria-label^=Switch]")
  const title = box("main h1")
  const main = frame.querySelector("main")
  const frameBox = frame.getBoundingClientRect()
  if (!header || !wordmark || !dock || !toggle || !title || !main) return {}
  const mainBox = main.getBoundingClientRect()
  const contentRight = mainBox.right - parseFloat(getComputedStyle(main).paddingRight)
  const r = (n: number) => String(Math.round(n * 10) / 10)
  const numbers: Numbers = {
    header: r(header.height),
    controls: [wordmark, dock, search, toggle].filter(Boolean).map((b) => r(b!.height)).join(", "),
    "gap, search to theme": search ? r(toggle.left - search.right) : "no field below 768",
    "left gutter": r(wordmark.left - frameBox.left),
    "right gutter": r(frameBox.right - toggle.right),
    "wordmark to page title": r(wordmark.left - title.left),
    "theme to page right edge": r(toggle.right - contentRight),
  }
  if (dock.left > wordmark.right && dock.left - wordmark.right < 40) numbers["gap, wordmark to sections"] = r(dock.left - wordmark.right)
  else numbers["sections centre to window centre"] = r(dock.left + dock.width / 2 - (frameBox.left + frameBox.width / 2))
  return numbers
}

function Version({
  version,
  name,
  note,
  overview,
  pieces,
}: {
  version: Version
  name: string
  note: string
  overview: ReactNode
  pieces: SearchPiece[]
}) {
  const frame = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [numbers, setNumbers] = useState<Numbers>({})

  useEffect(() => {
    const el = frame.current
    if (!el) return
    const update = () => setNumbers(measure(el))
    const observer = new ResizeObserver(update)
    observer.observe(el)
    update()
    return () => observer.disconnect()
  }, [])

  return (
    <section aria-label={name} className="flex flex-col gap-3">
      <div className={cn(column, "flex items-baseline gap-2 text-sm")}>
        <h2 className="font-medium">{name}</h2>
        <p className="text-muted-foreground">{note}</p>
      </div>
      <div
        ref={frame}
        data-lab-frame={version}
        onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
        className="relative h-[560px] overflow-y-auto border-y border-border bg-background"
      >
        <LabHeader version={version} scrolled={scrolled} pieces={pieces} hotkey={version === "a"} />
        <main className={cn(column, "pt-10 pb-24")}>{overview}</main>
      </div>
      <dl data-lab-caption className={cn(column, "flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground")}>
        {Object.entries(numbers).map(([label, value]) => (
          <div key={label} className="flex gap-1">
            <dt>{label}</dt>
            <dd className="text-foreground tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

const noop = () => () => {}

function HeaderLab({
  search,
  ...overview
}: ComponentProps<typeof LibraryOverview> & { search: SearchPiece[] }) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const switchId = useId()

  return (
    <div className="flex flex-col gap-16 pb-24">
      <div className={cn(column, "flex items-center justify-between pt-10")}>
        <h1 className="text-sm font-medium">Header lab</h1>
        <div className="flex items-center gap-2">
          <Switch
            id={switchId}
            checked={mounted && resolvedTheme === "dark"}
            onCheckedChange={(night) => setTheme(night ? "dark" : "light")}
          />
          <Label htmlFor={switchId}>Night</Label>
        </div>
      </div>
      {versions.map(({ version, name, note }) => (
        <Version
          key={version}
          version={version}
          name={name}
          note={note}
          pieces={search}
          overview={<LibraryOverview {...overview} />}
        />
      ))}
    </div>
  )
}

export { HeaderLab }

"use client"

import * as React from "react"
import { cn } from "cn"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Glass Top: the top of a page on a phone and a tablet with no bar across it.
// Clear glass buttons float over the page: one button at the start (the
// app's mark, or back), one group at the end. In the middle, a capsule names
// where you are, and only once the page's own title has gone up out of view:
// until then it holds the tag (a level, a kind), or is not there. Press it to
// go back to the top.
//
// The page scrolls under it, and blurs and fades towards the top edge, so the
// buttons and a phone's clock stay readable over anything. At rest there is no
// fade: a picture that runs to the top edge is seen whole.
//
// The name is the page's first h1 (or the first element with data-glass-title)
// unless title says otherwise; only the
// heading's first run of words is taken, so a second line in another tone or
// language stays out. Keep one action at the end when there is a title.
//
// In a page that scrolls inside a box of its own, pass that box as scroller and
// put both in one relative parent.
//
// On a desktop it can stand behind a Glass Nav: the mark at one end, the actions
// at the other, and the same fade under all three.
//
// ClearButton is one control in the same glass, ClearGroup a capsule
// for two or three. ClearPanel is a sheet of it for words over a picture: more
// solid, so text reads at the lightest spot, and it follows Day and Night.

const clear = "relative isolate flex items-center bg-clear text-clear-ink shadow-clear backdrop-blur-md backdrop-saturate-150"

const press = "outline-none transition-[scale,background-color] duration-quick ease-drum focus-visible:ring-3 focus-visible:ring-ring/60"

function ClearButton({ label, render, className, children, ...props }: Omit<React.ComponentProps<"button">, "aria-label"> & { label: string; /** What draws a link in place of a button: a router's Link with its href. */ render?: React.ReactElement<{ className?: string; children?: React.ReactNode }> }) {
  const look = cn(
    clear,
    press,
    "size-11 shrink-0 justify-center rounded-nav hover:bg-clear-hover active:scale-94 [&_svg]:size-5.5",
    // In a group the group is the glass.
    "in-data-[slot=clear-group]:w-12 in-data-[slot=clear-group]:bg-transparent in-data-[slot=clear-group]:shadow-none in-data-[slot=clear-group]:backdrop-filter-none in-data-[slot=clear-group]:hover:bg-clear-ink/6",
    className
  )
  const control = render ? (
    React.cloneElement(render, { "data-slot": "clear-button", "aria-label": label, className: look, children, ...props } as object)
  ) : (
    <button type="button" data-slot="clear-button" aria-label={label} className={look} {...props}>
      {children}
    </button>
  )
  return (
    <Tooltip>
      <TooltipTrigger render={control} />
      <TooltipContent side="bottom" sideOffset={8}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function ClearGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="group" data-slot="clear-group" className={cn(clear, "h-11 gap-1.5 rounded-nav", className)} {...props} />
}

function ClearPanel({ className, ...props }: React.ComponentProps<"section">) {
  return <section data-slot="clear-panel" className={cn("isolate rounded-sheet bg-background/90 text-foreground shadow-paper backdrop-blur-xl backdrop-saturate-150", className)} {...props} />
}

// Each layer blurs a little more, nearer the top edge.
const veils = ["backdrop-blur-[1px] mask-b-from-60% mask-b-to-100%", "backdrop-blur-xs mask-b-from-45% mask-b-to-85%", "backdrop-blur-sm mask-b-from-30% mask-b-to-70%", "backdrop-blur-md mask-b-from-10% mask-b-to-55%"]

// A heading's first run of words, without the comma or full stop that leads on
// to the next, and where it ends on the screen.
function firstRun(heading: HTMLElement) {
  const texts = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
  while (texts.nextNode()) {
    const node = texts.currentNode
    const text = node.textContent!.trim().replace(/[,.:;]$/, "")
    if (!text) continue
    const range = document.createRange()
    range.selectNodeContents(node)
    return { text, lang: node.parentElement!.closest<HTMLElement>("[lang]")?.lang, bottom: range.getBoundingClientRect().bottom }
  }
}

function Capsule({ name, named, tag, media, topLabel, onTop }: { name: { text: string; lang?: string } | null; named: boolean; tag?: React.ReactNode; media?: React.ReactNode; topLabel: string; onTop: () => void }) {
  const shown = named || Boolean(tag)
  const part = "grid min-w-0 transition-[grid-template-columns,opacity] duration-move ease-drum motion-reduce:transition-none"
  return (
    <button
      type="button"
      data-slot="glass-top-title"
      inert={!named}
      aria-label={name ? `${name.text}. ${topLabel}` : topLabel}
      onClick={onTop}
      className={cn(clear, press, "h-11 max-w-full min-w-0 rounded-nav text-copy font-medium transition-[opacity,translate,scale] duration-move motion-reduce:transition-none active:scale-98", !shown && "-translate-y-1 opacity-0")}
    >
      <span className={cn(part, named || !tag ? "grid-cols-[1fr]" : "grid-cols-[0fr] opacity-0")}>
        <span className="flex min-w-0 items-center overflow-hidden">
          {media && <span aria-hidden="true" className="relative ml-1 flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-nav-place bg-clear-ink/6 not-has-[>svg]:*:absolute not-has-[>svg]:*:inset-0 not-has-[>svg]:*:size-full [&_img]:object-cover [&>svg]:size-5">{media}</span>}
          <span lang={name?.lang} className={cn("truncate pr-5", media ? "pl-2.5" : "pl-5")}>{name?.text}</span>
        </span>
      </span>
      {tag && (
        <span className={cn(part, named ? "grid-cols-[0fr] opacity-0" : "grid-cols-[1fr]")}>
          <span className="min-w-0 overflow-hidden">
            <span className="block truncate px-5">{tag}</span>
          </span>
        </span>
      )}
    </button>
  )
}

type GlassTopProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** Back, or the app's mark. */
  start?: React.ReactNode
  /** One action, or a ClearGroup of two or three. */
  end?: React.ReactNode
  /** Where you are, once the page's title is out of view. true takes the page's first heading; false leaves the capsule out. */
  title?: boolean | string
  titleLang?: string
  /** In the capsule while the page's title is still in view: a level, a kind. */
  tag?: React.ReactNode
  /** Before the name: a small picture of the thing, or an icon. */
  media?: React.ReactNode
  /** What pressing the capsule does. */
  topLabel?: string
  /** The box that scrolls, when it is not the window. */
  scroller?: React.RefObject<HTMLElement | null>
}

function GlassTop({ start, end, title = false, titleLang, tag, media, topLabel = "Back to the top", scroller, className, ...props }: GlassTopProps) {
  const root = React.useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = React.useState(false)
  // The name stays while the capsule fades out, so it never empties first.
  const [name, setName] = React.useState<{ text: string; lang?: string } | null>(null)
  const [named, setNamed] = React.useState(false)

  React.useEffect(() => {
    const box = scroller?.current
    const area: HTMLElement | Window = box ?? window
    const down = () => (box ? box.scrollTop : window.scrollY)
    let frame = 0
    const read = () => {
      frame = 0
      setScrolled(down() > 4)
      if (title === false) return
      const heading = Array.from((box ?? document).querySelectorAll<HTMLElement>("h1, [data-glass-title]")).find((h1) => h1.getClientRects().length > 0 && !h1.closest(".sr-only"))
      const run = heading && firstRun(heading)
      const text = typeof title === "string" ? title : (run?.text ?? "")
      const lang = typeof title === "string" ? titleLang : run?.lang
      const gone = run ? run.bottom < root.current!.getBoundingClientRect().bottom - 16 : down() > 120
      setNamed(gone && text !== "")
      if (gone && text) setName((now) => (now?.text === text && now.lang === lang ? now : { text, lang }))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    onScroll()
    area.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      area.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [title, titleLang, scroller])

  const onTop = () => (scroller?.current ?? window).scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })

  return (
    <header
      ref={root}
      data-slot="glass-top"
      data-scrolled={scrolled || undefined}
      className={cn("group/glass-top pointer-events-none inset-x-0 top-0 z-30 grid grid-cols-[1fr_minmax(0,auto)_1fr] items-center gap-2 pt-[max(--spacing(3),env(safe-area-inset-top))] pr-[max(--spacing(5),env(safe-area-inset-right))] pl-[max(--spacing(5),env(safe-area-inset-left))] md:px-6 md:pt-[max(--spacing(5),env(safe-area-inset-top))] *:pointer-events-auto", scroller ? "absolute" : "fixed", className)}
      {...props}
    >
      <div aria-hidden="true" className="pointer-events-none! absolute inset-x-0 top-0 -z-10 h-[calc(100%+--spacing(8))] opacity-0 transition-opacity duration-move ease-even group-data-scrolled/glass-top:opacity-100 motion-reduce:transition-none">
        {veils.map((veil) => (
          <div key={veil} className={cn("absolute inset-0", veil)} />
        ))}
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/75 via-50% to-transparent" />
      </div>
      <div className="flex justify-start">{start}</div>
      {title !== false ? <Capsule name={name} named={named} tag={tag} media={media} topLabel={topLabel} onTop={onTop} /> : <span />}
      <div className="flex justify-end">{end}</div>
    </header>
  )
}

export { ClearButton, ClearGroup, ClearPanel, GlassTop }

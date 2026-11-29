"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { SearchInput } from "@/components/ui/search-input"
import { TruncateLine } from "@/components/ui/truncate"
import { fluidMark, motionMs, useFluidHover } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

type SidebarLink = { href: string; name: string; icon: ReactNode }

// The filter text lives in session storage with its section, so it stays
// while moving between pages of one section and clears in another.
const filterKey = "antonio:nav-filter"

function readFilter(section: string) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(filterKey) ?? "null") as unknown
    if (saved && typeof saved === "object" && "section" in saved && "text" in saved) {
      if (saved.section === section && typeof saved.text === "string") return saved.text
    }
  } catch {}
  return ""
}

function writeFilter(section: string, text: string) {
  try {
    if (text) sessionStorage.setItem(filterKey, JSON.stringify({ section, text }))
    else sessionStorage.removeItem(filterKey)
  } catch {}
}

// Where the sidebar should scroll so the current row sits in the middle of
// the part below the filter, or null when the row is already in view. It
// uses nothing outside itself, so the pre-paint script can carry it as text.
function centreOfCurrent(nav: HTMLElement): number | null {
  const row = nav.querySelector<HTMLElement>('a[aria-current="page"]')
  const scroller = nav.closest<HTMLElement>('[data-slot="scroll-progress-viewport"]')
  const filter = nav.querySelector<HTMLElement>("[data-sidebar-filter]")
  if (!row || !scroller) return null
  const box = scroller.getBoundingClientRect()
  const { top, bottom, height } = row.getBoundingClientRect()
  // The filter sticks at its own (negative) top, so its stuck bottom edge is
  // where the visible rows begin.
  const covered = filter ? filter.offsetHeight + parseFloat(getComputedStyle(filter).top || "0") : 0
  const start = box.top + covered
  if (top >= start && bottom <= box.bottom) return null
  const middle = (start + box.bottom) / 2
  const max = scroller.scrollHeight - scroller.clientHeight
  return Math.min(max, Math.max(0, scroller.scrollTop + top + height / 2 - middle))
}

// On a load or reload the server's sidebar would paint at the top and jump
// once the scripts run; this runs right after the sidebar's markup instead.
const placeScript = `(function(n){var v=n&&n.closest('[data-slot="scroll-progress-viewport"]'),t=v&&(${centreOfCurrent.toString()})(n);if(v&&t!=null)v.scrollTop=t})(document.currentScript&&document.currentScript.previousElementSibling)`

const noop = () => () => {}

// Scrolls the sidebar to the current row when it is out of view. First time
// in place; later on the move duration and the drum curve, in place with
// reduced motion.
let glide: Animation | null = null

function revealCurrent(nav: HTMLElement, smooth: boolean) {
  const to = centreOfCurrent(nav)
  const scroller = nav.closest<HTMLElement>('[data-slot="scroll-progress-viewport"]')
  if (to === null || !scroller) return
  glide?.cancel()
  glide = null
  if (!smooth || prefersReducedMotion() || typeof Animation !== "function") {
    scroller.scrollTop = to
    return
  }
  // A target-less animation on the real curve gives the eased progress.
  const from = scroller.scrollTop
  const easing = getComputedStyle(document.documentElement).getPropertyValue("--ease-drum").trim() || "ease-out"
  const effect = new KeyframeEffect(null, null, { duration: motionMs("--duration-move", 300), easing, fill: "forwards" })
  const animation = new Animation(effect, document.timeline)
  glide = animation
  animation.play()
  const step = () => {
    if (glide !== animation) return
    const progress = effect.getComputedTiming().progress ?? 1
    scroller.scrollTop = from + (to - from) * progress
    if (animation.playState === "finished") glide = null
    else requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// Case and accent insensitive.
function fold(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
}

// The scroll ticks take the sidebar's right 18px (4px in, 14px at their
// widest) once the list scrolls. Then the rows end 10px before them, the same
// as the text's inset on the left, so the hover and active fills never touch
// a tick. Row tooltips open above (a mark's above the mark, so never over
// its row's name), below only when there is no room above, shifted to stay
// inside the sidebar and never into the ticks' 18px.
const tickRoom = 18

const clearOfTicks = {
  side: "top",
  collisionAvoidance: { side: "flip", align: "shift", fallbackAxisSide: "none" },
  collisionPadding: { top: 5, right: tickRoom, bottom: 5, left: 5 },
} as const

// A mark's tooltip sits above the mark with its end at the row's end, 10px
// past the mark (the row's own padding), so it stays inside the sidebar.
const markClearOfTicks = {
  ...clearOfTicks,
  align: "end",
  alignOffset: -10,
} as const

// A cut name's full text opens above, from the name's start, no wider than
// the room left of the ticks.
const fullNameClearOfTicks = {
  ...clearOfTicks,
  side: "top",
  align: "start",
  className: "max-w-(--available-width)",
} as const

// One group of rows with its own fluid hover: the highlight glides inside a
// group and never crosses into the next.
function Rows({ links, className }: { links: SidebarLink[]; className?: string }) {
  const pathname = usePathname()
  const hover = useFluidHover<HTMLDivElement>({ rows: "a" })
  return (
    <div ref={hover} className={cn("relative flex flex-col gap-0.5 [[data-overflowing]_&]:pr-4", className)}>
      <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-sidebar-hover")} />
      {links.map(({ href, name, icon }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            data-change-row
            className={cn(
              "relative flex h-7 items-center gap-2.5 rounded-md px-2.5 text-sm text-foreground",
              active && "bg-selected font-medium"
            )}
          >
            {active && icon}
            <TruncateLine tooltip={fullNameClearOfTicks}>{name}</TruncateLine>
            <ChangeTag page={href} className="ml-auto" tooltip={markClearOfTicks} />
          </Link>
        )
      })}
    </div>
  )
}

// The side list for the Library, Foundations and Motion, built from the Nav
// item. A filter sits on top, level with the page title, and stays at the top
// while the rows scroll under it; Overview follows, then the pages after one
// row of space. Only the active link shows its icon, in weight 500 on the
// selected fill, which moves the text to 36px. A name too long for the row
// (none today) is cut with an ellipsis and shows in full in a tooltip.
// The filter keeps rows whose name holds the text. Enter opens the first
// match, Escape clears and a second Escape leaves the field, Arrow Down moves
// into the rows.
function LibrarySidebar({ links, label }: { links: SidebarLink[]; label: string }) {
  const router = useRouter()
  const [text, setText] = useState("")
  const nav = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const shown = useRef<string | null>(null)
  const restoring = useRef(false)
  // True only in the server's markup and while hydrating it.
  const serverMarkup = useSyncExternalStore(noop, () => false, () => true)

  // Restored before the first paint of the sidebar, so the list does not flash.
  useLayoutEffect(() => {
    const saved = readFilter(label)
    if (saved) {
      restoring.current = true
      // Restored here on purpose: before paint, so the list does not flash.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setText(saved)
    } else writeFilter(label, "")
  }, [label])

  // On every new page, after a restored filter has shortened the list.
  useLayoutEffect(() => {
    if (restoring.current) {
      restoring.current = false
      return
    }
    if (shown.current === pathname || !nav.current) return
    const first = shown.current === null
    shown.current = pathname
    revealCurrent(nav.current, !first)
  })

  const query = fold(text.trim())
  const matches = (link: SidebarLink) => !query || fold(link.name).includes(query)
  const [overview, ...rest] = links
  const groups = [[overview].filter(matches), rest.filter(matches)]
  const first = groups.flat()[0]

  function change(next: string) {
    setText(next)
    writeFilter(label, next)
  }

  return (
    <>
      <nav ref={nav} aria-label={label}>
        <div data-sidebar-filter className="sticky -top-[22px] z-10 bg-background pt-[34px] pb-3 [[data-overflowing]_&]:pr-4">
          <SearchInput
            aria-label={`Filter ${label}`}
            placeholder="Filter"
            value={text}
            onValueChange={change}
            className="w-full"
            onKeyDown={(event) => {
              if (event.key === "Enter" && first) {
                event.preventDefault()
                router.push(first.href)
              } else if (event.key === "Escape" && !text) {
                event.currentTarget.blur()
              } else if (event.key === "ArrowDown") {
                const row = nav.current?.querySelector<HTMLElement>("a[href]")
                if (row) {
                  event.preventDefault()
                  row.focus()
                }
              }
            }}
          />
        </div>
        {groups[0].length > 0 && <Rows links={groups[0]} />}
        {groups[1].length > 0 && <Rows links={groups[1]} className={groups[0].length > 0 ? "mt-4" : undefined} />}
        {!first && <p className="flex h-7 items-center px-2.5 text-sm text-muted-foreground">No matches</p>}
      </nav>
      {serverMarkup && <script dangerouslySetInnerHTML={{ __html: placeScript }} />}
    </>
  )
}

export { LibrarySidebar }
export type { SidebarLink }

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactElement, type RefObject } from "react"
import { cn } from "cn"

import { AntonioMark } from "@/components/antonio-mark"
import { ChangeTag } from "@/components/change-tag"
import {
  AwardIcon,
  LayersIcon,
  LayoutBentoIcon,
  LibraryIcon,
  MotionRingIcon,
  PanelLeftIcon,
  RocketIcon,
  type IconComponent,
} from "@/components/icons"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { NavItem, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { Link as TextLink } from "@/components/ui/link"
import { Text } from "@/components/ui/text"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { TruncateLine } from "@/components/ui/truncate"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

type SitePage = { href: string; name: string }

// A section of the site: its index, its count and the rail tooltip's hint
// (Library and Blocks, from their lists' lengths), and its pages A to Z.
type SiteSection = { href: string; name: string; count?: number; hint?: string; pages: SitePage[] }

// Static icons for the rail (no Animated Icon in nav rows).
const sectionIcons: Record<string, IconComponent> = {
  "/get-started": RocketIcon,
  "/foundations": LayersIcon,
  "/motion": MotionRingIcon,
  "/library": LibraryIcon,
  "/blocks": LayoutBentoIcon,
}

function sectionOf(sections: SiteSection[], pathname: string) {
  return sections.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
}

// Where the open page list should scroll so the current row sits in its
// middle, or null when the row is already in view. It uses nothing outside
// itself, so the pre-paint script can carry it as text.
function centreOfCurrent(nav: HTMLElement): number | null {
  const row = nav.querySelector<HTMLElement>('[data-site-pages] [aria-current="page"]')
  const scroller = row && row.closest<HTMLElement>('[data-slot="scroll-progress-viewport"]')
  if (!row || !scroller) return null
  const box = scroller.getBoundingClientRect()
  const { top, bottom, height } = row.getBoundingClientRect()
  if (top >= box.top && bottom <= box.bottom) return null
  const middle = (box.top + box.bottom) / 2
  const max = scroller.scrollHeight - scroller.clientHeight
  return Math.min(max, Math.max(0, scroller.scrollTop + top + height / 2 - middle))
}

// On a load the server's list would paint at the top and jump once the
// scripts run; this runs right after the sidebar's markup instead. It also
// marks a list that scrolls (data-overflowing, as Scroll Progress does once
// it runs), so the rows make room for the ticks from the first paint and do
// not narrow by 16 seconds later.
const placeScript = `(function(n){var p=n&&n.querySelector('[data-site-pages] [data-slot="scroll-progress-viewport"]');if(p)p.toggleAttribute("data-overflowing",p.scrollHeight-p.clientHeight>1);var t=n&&(${centreOfCurrent.toString()})(n),r=n&&n.querySelector('[data-site-pages] [aria-current="page"]'),v=r&&r.closest('[data-slot="scroll-progress-viewport"]');if(v&&t!=null)v.scrollTop=t})(document.currentScript&&document.currentScript.previousElementSibling)`

const noop = () => () => {}

// Scrolls the list to the current row when it is out of view. First time in
// place; later on the move duration and the drum curve, in place with
// reduced motion.
let glide: Animation | null = null

function revealCurrent(nav: HTMLElement, smooth: boolean) {
  const to = centreOfCurrent(nav)
  const scroller = nav
    .querySelector('[data-site-pages] [aria-current="page"]')
    ?.closest<HTMLElement>('[data-slot="scroll-progress-viewport"]')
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

// The scroll ticks take the list's right 18px (4px in, 14px at their
// widest) once it scrolls. Then the rows end 16 before the edge, so the
// hover and selected fills never touch a tick. A row's tooltips stay clear
// of the ticks' 18px.
const tickRoom = 18

const clearOfTicks = {
  side: "top",
  collisionAvoidance: { side: "flip", align: "shift", fallbackAxisSide: "none" },
  collisionPadding: { top: 5, right: tickRoom, bottom: 5, left: 5 },
} as const

const markClearOfTicks = { ...clearOfTicks, align: "end", alignOffset: -10 } as const

const fullNameClearOfTicks = {
  ...clearOfTicks,
  side: "top",
  align: "start",
  className: "max-w-(--available-width)",
} as const

// Every icon control names itself in a tooltip and its aria-label. A nav
// row keeps its own slot (nav-item), so the list's one hover finds it.
function Tip({
  label,
  hint,
  side = "bottom",
  row,
  children,
}: {
  label: string
  hint?: string
  side?: "bottom" | "right"
  row?: boolean
  children: ReactElement
}) {
  return (
    <Tooltip>
      <TooltipTrigger {...(row && { "data-slot": "nav-item" })} render={children} />
      <TooltipContent side={side} hint={hint}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function Mark() {
  return (
    <Link href="/" aria-label="António" className="flex size-7 shrink-0 items-center justify-center rounded-md text-foreground">
      <AntonioMark size={20} />
    </Link>
  )
}

// The five section icons, one icon button wide, each linking to its
// section's index, with the real Tooltip at its right (Library and Blocks
// add their count as the hint). The current section's icon is selected.
// The rail in the sidebar, in the folded rail and in the Sheet. Same Nav
// List, row height (h-7) and gap as the worded rows on Get started, so the
// five items sit at the same heights in both.
function SectionIcons({ sections, onPicked }: { sections: SiteSection[]; onPicked?: () => void }) {
  const pathname = usePathname()
  const open = sectionOf(sections, pathname)
  return (
    <NavList hover="sidebar">
      {sections.map(({ href, name, hint }) => {
        const Icon = sectionIcons[href]
        return (
          <Tip key={href} label={name} hint={hint} side="right" row>
            <NavItem
              look="plain"
              active={open?.href === href}
              aria-label={name}
              render={<Link href={href} onClick={onPicked} />}
              className="size-7 justify-center px-0 [&_svg]:size-4"
            >
              {Icon && <Icon />}
            </NavItem>
          </Tip>
        )
      })}
    </NavList>
  )
}

// The section whose page list lies under the sheet. On a page it is that
// page's section at once. On an index the list that was on screen stays
// while the sheet slides over it, and only then becomes the index's own
// (hidden by then), so nothing changes under the moving sheet.
function useListUnder(sections: SiteSection[], pathname: string, onPage: boolean, still: boolean) {
  const open = sectionOf(sections, pathname)
  const target = open && open.pages.length > 0 ? open.href : null
  const [kept, setKept] = useState(target)
  const now = onPage || kept === null || still
  if (now && kept !== target) setKept(target)

  useEffect(() => {
    if (kept === target) return
    const timer = window.setTimeout(() => setKept(target), prefersReducedMotion() ? 0 : motionMs("--duration-move", 300))
    return () => window.clearTimeout(timer)
  }, [kept, target])

  return sections.find(({ href }) => href === (now ? target : kept)) ?? null
}

// The sidebar's body, in two layers beside the column of section icons.
// The icons never move: one column at the body's start, centred top to
// bottom, the current section's icon selected. Under: the current section's
// page list, in its place beside the icons, never moving. Over it: one sheet
// in the sidebar's colour with the five words (and Library's and Blocks'
// counts), covering the list's area exactly. Not on a page (Get started, the
// indexes) the sheet covers the list and each icon reads with its word as
// one row: the hover lights icon and word together, and the selected fill is
// the icon's square (its end corners square) joined by the word's part.
// Into a page the sheet slides toward the start by its own width, clipped at
// the icons' column, so it tucks in behind them, and uncovers the list; back
// to an index it slides out again. globals.css (Site nav) has the moves and
// the hiding after them; whatever is covered or tucked away is inert. still:
// no moves (the Sheet, 1023 down).
function SidebarBody({
  sections,
  still,
  onPicked,
  bodyRef,
}: {
  sections: SiteSection[]
  still?: boolean
  onPicked?: () => void
  bodyRef: RefObject<HTMLDivElement | null>
}) {
  const pathname = usePathname()
  const open = sectionOf(sections, pathname)
  // A page: one of a section's own pages. Anything else (an index, Get
  // started, an unknown address) shows the words.
  const onPage = Boolean(open?.pages.some(({ href }) => href === pathname))
  const list = useListUnder(sections, pathname, onPage, Boolean(still))

  // Off a page the icon is out of the tab order and the row is its word, so
  // an icon that kept focus (picked with the keyboard on a page) hands it to
  // its row: one outline round icon and word, not the icon's square alone.
  useEffect(() => {
    const body = bodyRef.current
    const icon = document.activeElement
    if (onPage || !body || !(icon instanceof HTMLElement) || !icon.matches("[data-site-icon]") || !body.contains(icon)) return
    body.querySelector<HTMLElement>(`[data-site-sheet] a[href="${icon.getAttribute("href")}"]`)?.focus({ preventScroll: true })
  }, [onPage, pathname, bodyRef])

  return (
    <div ref={bodyRef} className="flex min-h-0 flex-1 flex-col">
    <NavList
      hover="sidebar"
      data-site-body={onPage ? "page" : "index"}
      data-still={still ? "" : undefined}
      className="min-h-0 flex-1 flex-row gap-0 py-6"
    >
      {/* Not on a page: the rows the hover lights, each as wide as the body,
          so icon and word light as one. */}
      {!onPage && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 inset-y-6 flex flex-col justify-center gap-0.5">
          {sections.map(({ href }) => (
            <span key={href} data-slot="nav-item" className="h-7 shrink-0" />
          ))}
        </div>
      )}

      <nav aria-label="Sections" aria-hidden={onPage ? undefined : true} className="flex w-7 shrink-0 flex-col justify-center gap-0.5">
        {sections.map(({ href, name, hint }) => {
          const Icon = sectionIcons[href]
          return (
            <Tooltip key={href} disabled={!onPage}>
              <TooltipTrigger
                data-slot={onPage ? "nav-item" : "site-icon"}
                render={
                  <NavItem
                    look="plain"
                    active={open?.href === href}
                    aria-label={name}
                    tabIndex={onPage ? undefined : -1}
                    data-site-icon=""
                    render={<Link href={href} onClick={onPicked} />}
                    className="size-7 justify-center px-0 [&_svg]:size-4"
                  >
                    {Icon && <Icon />}
                  </NavItem>
                }
              />
              <TooltipContent side="right" hint={hint}>
                {name}
              </TooltipContent>
            </Tooltip>
          )
        })}
      </nav>

      {/* On a page the body's hover lights an icon only while the pointer
          is on the icons' column: over the page list or the room round it,
          it steps away. */}
      <div data-site-layers="" data-fluid-skip={onPage ? "" : undefined} className="relative min-w-0 flex-1">
        {list && (
          <nav
            key={list.href}
            aria-label={list.name}
            data-site-list=""
            inert={!onPage}
            className="absolute inset-0 flex flex-col justify-center pl-3"
          >
            <ScrollProgress data-site-pages className="-m-1 min-h-0 shrink">
              <NavList hover="sidebar" className="p-1 [[data-overflowing]_&]:pr-5">
                {list.pages.map((page) => (
                  <NavItem
                    key={page.href}
                    look="plain"
                    active={pathname === page.href}
                    render={<Link href={page.href} onClick={onPicked} />}
                  >
                    <TruncateLine tooltip={fullNameClearOfTicks}>{page.name}</TruncateLine>
                    <ChangeTag page={page.href} className="ml-auto" tooltip={markClearOfTicks} />
                  </NavItem>
                ))}
              </NavList>
            </ScrollProgress>
          </nav>
        )}

        <nav
          aria-label="Sections"
          data-site-sheet=""
          inert={onPage}
          className="absolute inset-0 flex flex-col justify-center gap-0.5"
        >
          {sections.map(({ href, name, count }) => (
            <NavItem
              key={href}
              look="plain"
              // On a page the section's word keeps its fill, so that part of
              // the selected row leaves with the sheet.
              active={pathname === href || (onPage && open?.href === href)}
              data-slot="site-word"
              render={<Link href={href} onClick={onPicked} />}
              className="shrink-0 rounded-s-none ps-2"
            >
              <span className="truncate">{name}</span>
              {count !== undefined && <NavItemTrailing>{count}</NavItemTrailing>}
            </NavItem>
          ))}
        </nav>
      </div>
    </NavList>
    </div>
  )
}

// The sidebar, expanded: head (the mark, Collapse), the body above, foot
// (Credits, the theme). A short page list sits centred on the icons' centre
// line; a long one fills the body and scrolls inside Scroll Progress.
// inSheet: the same sidebar in the Sheet (1023 down), with no Collapse and
// no moves; picking a row closes the Sheet.
function SiteNav({
  sections,
  inSheet,
  onCollapse,
  onPicked,
}: {
  sections: SiteSection[]
  inSheet?: boolean
  onCollapse?: () => void
  onPicked?: () => void
}) {
  const pathname = usePathname()
  const body = useRef<HTMLDivElement>(null)
  const shown = useRef<string | null>(null)
  // True only in the server's markup and while hydrating it.
  const serverMarkup = useSyncExternalStore(noop, () => false, () => true)

  // The current row in view on load and on every page change. It glides
  // only when the list was already on screen (a page to a page of the same
  // section); a list the sheet uncovers is in place before it shows.
  useLayoutEffect(() => {
    if (shown.current === pathname || !body.current) return
    const from = shown.current
    shown.current = pathname
    const was = from === null ? undefined : sectionOf(sections, from)
    const glide = Boolean(was && was === sectionOf(sections, pathname) && was.pages.some(({ href }) => href === from))
    revealCurrent(body.current, glide)
  })

  // Unfolded again: the list is new on screen, so place it at once.
  useEffect(() => {
    const place = () => body.current && revealCurrent(body.current, false)
    window.addEventListener("antonio:site-nav", place)
    return () => window.removeEventListener("antonio:site-nav", place)
  }, [])

  return (
    <div
      data-site-nav-full={inSheet ? undefined : ""}
      // Three rows, head and foot 48 each (the foot: Credits and the theme,
      // 4, the author line), so the body's height, and the section icons
      // centred in it, is right before the foot's markup has arrived on a
      // slow connection. The head keeps its 28 row at the top and the rest
      // empty, so the icons stay on the sidebar's middle, as on the rail.
      className={cn(
        "h-full min-h-0 grid-rows-[--spacing(12)_minmax(0,1fr)_--spacing(12)]",
        inSheet ? "grid" : "hidden w-64 shrink-0 lg:grid"
      )}
    >
      <div className="flex h-7 shrink-0 items-center justify-between">
        <Mark />
        {!inSheet && (
          <Tip label="Collapse sidebar">
            <Button variant="ghost" size="icon" aria-label="Collapse sidebar" onClick={onCollapse}>
              <PanelLeftIcon />
            </Button>
          </Tip>
        )}
      </div>

      <SidebarBody sections={sections} still={inSheet} onPicked={onPicked} bodyRef={body} />
      {!inSheet && serverMarkup && <script dangerouslySetInnerHTML={{ __html: placeScript }} />}

      <div className="flex flex-col justify-end gap-1">
        <div className="flex shrink-0 items-center gap-1">
          <NavList hover="sidebar" className="min-w-0 flex-1">
            <NavItem look="plain" active={pathname === "/credits"} render={<Link href="/credits" onClick={onPicked} />}>
              Credits
            </NavItem>
          </NavList>
          <ThemeToggle />
        </div>
        {/* Who made it, and the code, as on the landing. */}
        <Text variant="quiet" className="ps-2.5 text-xs">
          By Rui Simões ·{" "}
          <TextLink variant="quiet" external href="https://github.com/ruidssimoes-rdss/Antonio">
            Code
          </TextLink>
        </Text>
      </div>
    </div>
  )
}

// The folded sidebar, one icon button wide: the mark, Expand under it, the
// section icons, Credits and the theme at the foot. Head and foot are the
// same height (two 28 controls, 10 apart), so the icons' body has the same
// centre as the expanded sidebar's and the icons do not move when it folds.
function SiteRail({ sections, onExpand }: { sections: SiteSection[]; onExpand: () => void }) {
  const pathname = usePathname()
  return (
    <div data-site-rail="" className="hidden h-full w-7 shrink-0 flex-col items-center gap-2.5 md:flex lg:hidden">
      <Mark />
      <Tip label="Expand sidebar" side="right">
        <Button variant="ghost" size="icon" aria-label="Expand sidebar" onClick={onExpand}>
          <PanelLeftIcon />
        </Button>
      </Tip>
      <nav aria-label="Sections" className="-my-2.5 flex min-h-0 flex-1 flex-col justify-center py-6">
        <SectionIcons sections={sections} />
      </nav>
      <div className="flex shrink-0 flex-col items-center gap-2.5">
        <NavList hover="sidebar">
          <Tip label="Credits" side="right" row>
            <NavItem
              look="plain"
              active={pathname === "/credits"}
              aria-label="Credits"
              render={<Link href="/credits" />}
              className="size-7 justify-center px-0 [&_svg]:size-4"
            >
              <AwardIcon />
            </NavItem>
          </Tip>
        </NavList>
        <ThemeToggle />
      </div>
    </div>
  )
}

export { SiteNav, SiteRail, sectionIcons, sectionOf }
export type { SiteSection, SitePage }

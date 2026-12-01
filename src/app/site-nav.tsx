"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type ReactElement, type ReactNode } from "react"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import {
  AsteriskIcon,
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
import { BrandMark } from "@/components/ui/brand-mark"
import { Button } from "@/components/ui/button"
import { NavItem, NavItemChildren, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { ScrollProgress } from "@/components/ui/scroll-progress"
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
// scripts run; this runs right after the sidebar's markup instead.
const placeScript = `(function(n){var t=n&&(${centreOfCurrent.toString()})(n),r=n&&n.querySelector('[data-site-pages] [aria-current="page"]'),v=r&&r.closest('[data-slot="scroll-progress-viewport"]');if(v&&t!=null)v.scrollTop=t})(document.currentScript&&document.currentScript.previousElementSibling)`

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
    <Link href="/" aria-label="António, home" className="flex size-7 shrink-0 items-center justify-center rounded-md">
      <BrandMark size="sm" look="plain" aria-hidden="true">
        <AsteriskIcon />
      </BrandMark>
    </Link>
  )
}

// The sidebar, expanded: head (the mark, Collapse), nav, foot (Credits, the
// theme). The nav grows from the middle: the five section rows never shrink,
// the open section's page list is the only part that scrolls, so a short
// list sits centred and a long one fills the nav, then scrolls, the rows
// after it pushed to the nav's foot and always in view.
// inSheet: the same tree in the Sheet (768 down), with no Collapse; picking
// a row closes the Sheet.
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
  const nav = useRef<HTMLElement>(null)
  const shown = useRef<string | null>(null)
  const open = sectionOf(sections, pathname)
  // True only in the server's markup and while hydrating it.
  const serverMarkup = useSyncExternalStore(noop, () => false, () => true)

  // The current row in view on load and on every page change.
  useLayoutEffect(() => {
    if (shown.current === pathname || !nav.current) return
    const first = shown.current === null
    shown.current = pathname
    revealCurrent(nav.current, !first)
  })

  // Unfolded again: the list is new on screen, so place it at once.
  useEffect(() => {
    const place = () => nav.current && revealCurrent(nav.current, false)
    window.addEventListener("antonio:site-nav", place)
    return () => window.removeEventListener("antonio:site-nav", place)
  }, [])

  const row = (href: string, children: ReactNode, className?: string) => (
    <NavItem
      key={href}
      look="plain"
      active={pathname === href}
      render={<Link href={href} onClick={onPicked} />}
      className={className}
    >
      {children}
    </NavItem>
  )

  return (
    <div
      className={cn(
        "h-full min-h-0 flex-col",
        inSheet ? "flex" : "hidden w-64 shrink-0 lg:flex lg:in-data-[site-nav=collapsed]:hidden"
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

      <nav ref={nav} aria-label="Sections" className="flex min-h-0 flex-1 flex-col justify-center py-6">
        <NavList hover="sidebar" className="min-h-0">
          {sections.map((section) => (
            <SectionRows key={section.href} section={section} open={open?.href === section.href} row={row} />
          ))}
        </NavList>
      </nav>
      {!inSheet && serverMarkup && <script dangerouslySetInnerHTML={{ __html: placeScript }} />}

      <div className="flex shrink-0 items-center gap-1">
        <NavList hover="sidebar" className="min-w-0 flex-1">
          {row("/credits", "Credits")}
        </NavList>
        <ThemeToggle />
      </div>
    </div>
  )
}

function SectionRows({
  section,
  open,
  row,
}: {
  section: SiteSection
  open: boolean
  row: (href: string, children: ReactNode, className?: string) => ReactNode
}) {
  const { href, name, count, pages } = section
  return (
    <>
      {row(
        href,
        <>
          <span className="truncate">{name}</span>
          {count !== undefined && <NavItemTrailing>{count}</NavItemTrailing>}
        </>,
        "shrink-0"
      )}
      {open && pages.length > 0 && (
        <ScrollProgress data-site-pages className="min-h-0 shrink">
          <NavList hover="sidebar">
            <NavItemChildren className="[[data-overflowing]_&]:pr-4">
              {pages.map((page) =>
                row(
                  page.href,
                  <>
                    <TruncateLine tooltip={fullNameClearOfTicks}>{page.name}</TruncateLine>
                    <ChangeTag page={page.href} className="ml-auto" tooltip={markClearOfTicks} />
                  </>
                )
              )}
            </NavItemChildren>
          </NavList>
        </ScrollProgress>
      )}
    </>
  )
}

// The rail, one icon button wide: the mark, Expand under it, the five
// section icons centred in the space between (the nav's rule), Credits and
// the theme at the foot. Each icon has the real Tooltip at its right;
// Library and Blocks add their count as the hint.
function SiteRail({ sections, onExpand }: { sections: SiteSection[]; onExpand: () => void }) {
  const pathname = usePathname()
  const open = sectionOf(sections, pathname)
  return (
    <div className="hidden h-full w-7 shrink-0 flex-col items-center gap-2.5 md:flex lg:hidden lg:in-data-[site-nav=collapsed]:flex">
      <Mark />
      <Tip label="Expand sidebar" side="right">
        <Button variant="ghost" size="icon" aria-label="Expand sidebar" onClick={onExpand}>
          <PanelLeftIcon />
        </Button>
      </Tip>
      <nav aria-label="Sections" className="flex min-h-0 flex-1 flex-col justify-center py-6">
        <NavList hover="sidebar">
          {sections.map(({ href, name, hint }) => {
            const Icon = sectionIcons[href]
            return (
              <Tip key={href} label={name} hint={hint} side="right" row>
                <NavItem
                  look="plain"
                  active={open?.href === href}
                  aria-label={name}
                  render={<Link href={href} />}
                  className="size-7 justify-center px-0 [&_svg]:size-4"
                >
                  {Icon && <Icon />}
                </NavItem>
              </Tip>
            )
          })}
        </NavList>
      </nav>
      <div className="flex shrink-0 flex-col items-center gap-1">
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

export { SiteNav, SiteRail, sectionOf }
export type { SiteSection, SitePage }

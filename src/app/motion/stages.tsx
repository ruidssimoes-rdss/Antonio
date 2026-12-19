"use client"

import { useRef, useState, type ReactNode } from "react"
import { flushSync } from "react-dom"

import { CalendarIcon, CopyIcon, HomeIcon, PencilIcon, SchoolIcon, TagIcon, TrashIcon } from "@/components/icons"
import { BoxIcon } from "@/components/site-icons"
import { WordDrum } from "@/components/landing/word-drum"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"
import { NavItem, NavList } from "@/components/ui/nav-item"
import { forgetLearnedWidths } from "@/components/ui/resizable"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Slider } from "@/components/ui/slider"
import { Spinner, type SpinnerVariant } from "@/components/ui/spinner"
import { SplitView, SplitViewDetail, SplitViewItem, SplitViewList } from "@/components/ui/split-view"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

import { Row } from "@/app/library/demos/row"

import { useReplay, useStage } from "./stage"

// The stages of the Motion pages. Each runs its behaviour on real António
// pieces on Replay, never on load, and honours the stage's Reduced motion
// switch through the pieces' own reduced motion reading.

// A named part of a stage: a demo row, its pieces in a line.
function Part({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Row label={label}>
      <div className="flex min-h-7 w-full flex-wrap items-center justify-center gap-3">{children}</div>
    </Row>
  )
}

// Timed steps; the returned function cancels the ones still to come.
function schedule(steps: [number, () => void][]) {
  const timers = steps.map(([at, step]) => window.setTimeout(step, at))
  return () => timers.forEach((timer) => window.clearTimeout(timer))
}

function cssVariable(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

// A pointer drag played as mouse events: down at the first point, a move to
// each next one every `step` ms, up at the last. The events go where a real
// mouse would send them, so the pieces' own drag code runs.
function playDrag(start: Element, points: { x: number; y: number }[], step: number, at = 0) {
  const send = (type: string, { x, y }: { x: number; y: number }, buttons: number) => {
    const target = type === "pointerdown" ? start : (document.elementFromPoint(x, y) ?? document.body)
    const init = { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, button: 0, buttons }
    target.dispatchEvent(new PointerEvent(type, { ...init, pointerId: 1, pointerType: "mouse", isPrimary: true }))
    if (type === "pointerdown") target.dispatchEvent(new MouseEvent("mousedown", init))
    if (type === "pointerup") target.dispatchEvent(new MouseEvent("mouseup", init))
  }
  return schedule([
    [at, () => send("pointerdown", points[0], 1)],
    ...points.slice(1).map((point, i): [number, () => void] => [at + (i + 1) * step, () => send("pointermove", point, 1)]),
    [at + points.length * step, () => send("pointerup", points[points.length - 1], 0)],
  ])
}

// Points from a to b, `count` of them, end included.
function path(a: { x: number; y: number }, b: { x: number; y: number }, count: number) {
  return Array.from({ length: count }, (_, i) => ({
    x: a.x + ((b.x - a.x) * (i + 1)) / count,
    y: a.y + ((b.y - a.y) * (i + 1)) / count,
  }))
}

// Curves and timings ---------------------------------------------------------

const lanes = [
  { name: "Drum curve", variable: "--ease-drum", use: "Arriving: fast start, long settle" },
  { name: "Even curve", variable: "--ease-even", use: "Resizing or leaving" },
]

function CurvesStage() {
  const badges = useRef<(HTMLSpanElement | null)[]>([])

  // Each Badge travels its track in 300 on its curve; reduced motion jumps.
  useReplay(() => {
    badges.current.forEach((badge, i) => {
      const track = badge?.parentElement
      if (!badge || !track) return
      badge.getAnimations().forEach((animation) => animation.cancel())
      badge.animate([{ translate: "0 0" }, { translate: `${track.clientWidth - badge.offsetWidth - 8}px 0` }], {
        duration: prefersReducedMotion(badge) ? 0 : motionMs("--duration-move", 300),
        easing: cssVariable(lanes[i].variable) || "ease",
        fill: "forwards",
      })
    })
  })

  return lanes.map(({ name, variable, use }, i) => (
    <Row key={name} label={name}>
      <div className="flex w-full flex-col gap-2">
        <p className="text-xs text-muted-foreground">
          {variable}, {use}
        </p>
        <div className="relative flex h-9 items-center rounded-lg bg-muted px-1">
          <span
            ref={(el) => {
              badges.current[i] = el
            }}
            className="inline-flex"
          >
            <Badge variant="secondary">300</Badge>
          </span>
        </div>
      </div>
    </Row>
  ))
}

// Moving highlight -----------------------------------------------------------

const tabs = ["Upcoming", "Past", "Cancelled"]
const ranges = ["Day", "Week", "Month"]
const hoverRows = ["Bookings", "Lessons", "Schools", "Instructors", "Payouts"]

// A mouse pointer resting on the middle of each element in turn, every
// `step` ms from `at`, then leaving the list: the pieces' own hover runs.
function playHover(elements: Element[], step: number, at = 0) {
  const box = elements[0]?.closest("[data-fluid]")
  const send = (target: Element, type: string) => {
    const { left, top, width, height } = target.getBoundingClientRect()
    target.dispatchEvent(
      new PointerEvent(type, {
        bubbles: type === "pointermove",
        clientX: left + width / 2,
        clientY: top + height / 2,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
      })
    )
  }
  return schedule([
    ...elements.map((element, i): [number, () => void] => [at + i * step, () => send(element, "pointermove")]),
    [at + elements.length * step + 200, () => box && send(box, "pointerleave")],
  ])
}

function MovingHighlightStage() {
  const [tab, setTab] = useState(tabs[0])
  const [range, setRange] = useState(ranges[1])
  const nav = useRef<HTMLDivElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const [menu, setMenu] = useState(false)
  const menuTrigger = useRef<HTMLButtonElement>(null)

  // The chosen tab and range move first; then a pointer runs down the nav
  // list and across the tab strip, and the fluid hover follows it; last the
  // menu opens and Arrow Down moves its highlight two rows, then it closes
  // and focus goes back to where it was.
  useReplay(() => {
    const rows = (box: HTMLElement | null, selector: string) => [...(box?.querySelectorAll(selector) ?? [])]
    const before = document.activeElement
    const arrowDown = () =>
      document.activeElement?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", code: "ArrowDown", bubbles: true, cancelable: true }))
    const stops = [
      schedule([
        [4400, () => menuTrigger.current?.checkVisibility() && setMenu(true)],
        [5100, arrowDown],
        [5500, arrowDown],
        [6200, () => setMenu(false)],
        [6700, () => before instanceof HTMLElement && before.focus({ preventScroll: true })],
      ]),
      schedule([
        [0, () => (setTab(tabs[1]), setRange(ranges[2]))],
        [500, () => (setTab(tabs[2]), setRange(ranges[0]))],
        [1000, () => (setTab(tabs[0]), setRange(ranges[1]))],
      ]),
      playHover(rows(nav.current, "[data-slot=nav-item]"), 260, 1400),
      playHover(rows(strip.current, "[data-slot=tabs-trigger]"), 260, 3200),
    ]
    return () => stops.forEach((stop) => stop())
  })

  return (
    <>
      <Part label="Nav list: hover glides down the rows">
        <div ref={nav} className="w-60">
          <NavList>
            {hoverRows.map((name) => (
              <NavItem key={name} href="#" active={name === "Bookings"} onClick={(event) => event.preventDefault()}>
                {name}
              </NavItem>
            ))}
          </NavList>
        </div>
      </Part>
      <Part label="Tabs, indicator and hover">
        <Tabs ref={strip} value={tab} onValueChange={(value) => setTab(String(value))}>
          <TabsList>
            {tabs.map((name) => (
              <TabsTrigger key={name} value={name}>
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </Part>
      <Part label="Toggle Group, pick one">
        <ToggleGroup
          aria-label="Range"
          variant="outline"
          value={[range]}
          onValueChange={(value) => {
            if (value[0]) setRange(value[0])
          }}
        >
          {ranges.map((name) => (
            <ToggleGroupItem key={name} value={name}>
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Part>
      <Part label="Menu: move along the rows">
        <DropdownMenu open={menu} onOpenChange={setMenu}>
          <DropdownMenuTrigger ref={menuTrigger} render={<Button variant="secondary" />}>Booking options</DropdownMenuTrigger>
          <MenuRows />
        </DropdownMenu>
      </Part>
    </>
  )
}

function MenuRows({ side }: { side?: "top" }) {
  return (
    <DropdownMenuContent side={side}>
      <DropdownMenuGroup>
        <DropdownMenuLabel>Booking</DropdownMenuLabel>
        <DropdownMenuItem>
          <PencilIcon />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CopyIcon />
          Duplicate
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">
        <TrashIcon />
        Delete
      </DropdownMenuItem>
    </DropdownMenuContent>
  )
}

// Springs --------------------------------------------------------------------

function SpringsStage() {
  const [on, setOn] = useState(false)
  const slider = useRef<HTMLDivElement>(null)

  // The Switch goes on and back off; the Slider's thumb is held, dragged past
  // the end of the track and released.
  useReplay(() => {
    const stopSwitch = schedule([
      [0, () => setOn(true)],
      [900, () => setOn(false)],
    ])
    const thumb = slider.current?.querySelector("[data-slot=slider-thumb]")
    const track = slider.current?.querySelector("[data-slot=slider-track]")
    if (!thumb || !track) return stopSwitch
    const a = thumb.getBoundingClientRect()
    const t = track.getBoundingClientRect()
    const from = { x: a.left + a.width / 2, y: a.top + a.height / 2 }
    const end = { x: t.right + 48, y: from.y }
    const stopDrag = playDrag(thumb, [from, ...path(from, end, 14)], 24, 150)
    return () => (stopSwitch(), stopDrag())
  })

  return (
    <>
      <Part label="Switch">
        <Switch aria-label="Weather hold" checked={on} onCheckedChange={setOn} />
      </Part>
      <Part label="Slider: hold the thumb, drag past the end">
        <div ref={slider} className="w-80">
          <Slider label="Tide" defaultValue={40} />
        </div>
      </Part>
    </>
  )
}

// Genie ----------------------------------------------------------------------

function GenieStage() {
  const [menu, setMenu] = useState(false)
  const [above, setAbove] = useState(false)

  // Opening moves focus into the popup and closing hands it to the trigger,
  // as always; once both have run, focus goes back to where it was (Replay).
  useReplay(() => {
    const before = document.activeElement
    return schedule([
      [0, () => setMenu(true)],
      [1100, () => setMenu(false)],
      [1600, () => setAbove(true)],
      [2700, () => setAbove(false)],
      [3100, () => before instanceof HTMLElement && before.focus({ preventScroll: true })],
    ])
  })

  return (
    <>
      <Part label="Dropdown Menu, opening below">
        <DropdownMenu open={menu} onOpenChange={setMenu}>
          <DropdownMenuTrigger render={<Button variant="secondary" />}>Booking options</DropdownMenuTrigger>
          <MenuRows />
        </DropdownMenu>
      </Part>
      <Part label="Dropdown Menu, opening above">
        <DropdownMenu open={above} onOpenChange={setAbove}>
          <DropdownMenuTrigger render={<Button variant="outline" />}>Maré 2.4</DropdownMenuTrigger>
          <MenuRows side="top" />
        </DropdownMenu>
      </Part>
    </>
  )
}

// Day and Night --------------------------------------------------------------

function DayAndNightStage() {
  const toggle = useRef<HTMLSpanElement>(null)

  // The real toggle, pressed: the whole site changes, as from the header.
  useReplay(() => {
    toggle.current?.querySelector("button")?.click()
  })

  return (
    <Part label="Theme toggle in the header">
      <span ref={toggle} className="inline-flex rounded-md border border-border">
        <ThemeToggle />
      </span>
      <Card size="sm" className="w-64">
        <CardHeader>
          <CardTitle>Maré 2.4</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">In review, tag due Fri 4 Dec.</CardContent>
      </Card>
    </Part>
  )
}

// Page transitions -----------------------------------------------------------

type Page = { name: string; description: string }

// The same rule as the site's pages, on a small frame: further down the list
// comes in from the right, further up from the left. The old page leaves in
// 100 on the even curve, 8px toward the far side; the new one arrives from
// 12px in 300 on the drum curve. Reduced motion: fades only, 100 out, 150 in.
function PageTransitionsStage({ pages }: { pages: Page[] }) {
  const [at, setAt] = useState(0)
  const [shown, setShown] = useState(0)
  const page = useRef<HTMLDivElement>(null)
  const latest = useRef(0)

  async function go(next: number) {
    const el = page.current
    if (!el || next === at) return
    const dir = next > at ? 1 : -1
    const run = ++latest.current
    setAt(next)
    const reduce = prefersReducedMotion(el)
    el.getAnimations().forEach((animation) => animation.cancel())
    const out = el.animate(
      [
        { opacity: 1, translate: "0 0" },
        { opacity: 0, translate: reduce ? "0 0" : `${-dir * 8}px 0` },
      ],
      { duration: motionMs("--duration-overlay", 100), easing: cssVariable("--ease-even"), fill: "forwards" }
    )
    await out.finished.catch(() => {})
    if (run !== latest.current) return
    flushSync(() => setShown(next))
    el.animate(
      [
        { opacity: 0, translate: reduce ? "0 0" : `${dir * 12}px 0` },
        { opacity: 1, translate: "0 0" },
      ],
      {
        duration: reduce ? motionMs("--duration-quick", 150) : motionMs("--duration-move", 300),
        easing: cssVariable("--ease-drum"),
        fill: "forwards",
      }
    )
  }

  useReplay(() => {
    void go((at + 1) % pages.length)
  })

  return (
    <Row>
      <div className="flex h-64 overflow-hidden rounded-xl border border-border">
        <nav aria-label="Pieces" className="flex w-40 shrink-0 flex-col gap-0.5 border-r border-border p-2">
          {pages.map(({ name }, i) => (
            <NavItem key={name} active={i === at} render={<button type="button" />} onClick={() => void go(i)}>
              {name}
            </NavItem>
          ))}
        </nav>
        <div className="min-w-0 flex-1 overflow-hidden p-6">
          <div ref={page} className="flex flex-col gap-1">
            <h3 className="text-sm font-medium">{pages[shown].name}</h3>
            <p className="text-sm text-muted-foreground">{pages[shown].description}</p>
            <div className="mt-4 flex h-28 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground">
              Preview
            </div>
          </div>
        </div>
      </div>
    </Row>
  )
}

// Drum -----------------------------------------------------------------------

// Replay starts the drum again from its first word. The drum reads reduced
// motion when it starts, so the switch starts it again too. The faded words
// reach three lines (the drum's --lh, set the same here) past the active
// one: room for them under the drum, and over it while the drum sits on the
// sentence's line, and nothing drawn past the tile.
function DrumStage() {
  const { run, reduced } = useStage()
  return (
    <Row>
      <div className="overflow-hidden pt-[calc(var(--lh)*3)] pb-[calc(var(--lh)*3)] [--lh:--spacing(7)] has-data-wrapped:pt-4 max-lg:pt-4 sm:[--lh:--spacing(9)]">
        <WordDrum key={`${run}-${reduced}`} />
      </div>
    </Row>
  )
}

// Tooltip -------------------------------------------------------------------

function TooltipStage() {
  const [open, setOpen] = useState(false)

  useReplay(() =>
    schedule([
      [0, () => setOpen(true)],
      [1400, () => setOpen(false)],
    ])
  )

  return (
    <Part label="Tooltip, with a hint">
      <Tooltip open={open} onOpenChange={setOpen}>
        <TooltipTrigger render={<Button variant="outline" />}>Copy link</TooltipTrigger>
        <TooltipContent hint="Anyone with the link can see the booking">
          Copy link <Kbd>⌘C</Kbd>
        </TooltipContent>
      </Tooltip>
    </Part>
  )
}

// Ticks ripple ---------------------------------------------------------------

function TicksStage({ names }: { names: string[] }) {
  const box = useRef<HTMLDivElement>(null)

  // Three scrolls a short way apart: each sends energy into the edge, and
  // the wave swells where the list is, then settles flat.
  useReplay(() => {
    const viewport = box.current?.querySelector<HTMLElement>("[data-slot=scroll-progress-viewport]")
    if (!viewport) return
    const room = viewport.scrollHeight - viewport.clientHeight
    const down = viewport.scrollTop < room / 2
    const stops = down ? [0.35, 0.7, 1] : [0.65, 0.3, 0]
    return schedule(stops.map((stop, i): [number, () => void] => [i * 450, () => viewport.scrollTo({ top: stop * room })]))
  })

  return (
    <Row>
      <div ref={box} className="mx-auto w-80">
        <ScrollProgress className="h-64 rounded-xl border border-border">
          <ul className="flex flex-col p-2">
            {names.map((name) => (
              <li key={name} className="flex h-8 items-center px-2.5 text-sm">
                {name}
              </li>
            ))}
          </ul>
        </ScrollProgress>
      </div>
    </Row>
  )
}

// Sidebar reflow ------------------------------------------------------------

const navRows = [
  { title: "Overview", icon: HomeIcon, active: true },
  { title: "Bookings", icon: CalendarIcon },
  { title: "Schools", icon: SchoolIcon },
  { title: "Releases", icon: TagIcon },
]

function SidebarStage() {
  const [open, setOpen] = useState(true)

  useReplay(() =>
    schedule([
      [0, () => setOpen(false)],
      [1000, () => setOpen(true)],
    ])
  )

  return (
    <Row>
      <div className="relative h-80 w-full overflow-hidden rounded-lg border">
        <SidebarProvider open={open} onOpenChange={setOpen} className="h-full min-h-full">
          <Sidebar className="absolute h-full">
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg">
                    <BoxIcon />
                    <div className="flex flex-col">
                      <span className="font-medium">Maré</span>
                      <span className="text-xs text-muted-foreground">Lisbon, Santos</span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Maré app</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navRows.map((row) => (
                      <SidebarMenuItem key={row.title}>
                        <NavItem href="#" active={row.active}>
                          <row.icon />
                          {row.title}
                        </NavItem>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
              <SidebarTrigger />
              <span className="text-sm font-medium">Overview</span>
            </header>
            <div className="flex flex-col gap-1 p-4">
              <p className="text-sm font-medium">Maré 2.4</p>
              <p className="text-sm text-muted-foreground">In review, tag due Fri 4 Dec.</p>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </Row>
  )
}

// Resizable snap -------------------------------------------------------------

const snapGroup = "motion-resizable-snap"

const threads = ["Ericeira weekly sync", "Maré 2.4 review", "Baleal school call", "December payouts", "Weather hold, Nazaré", "Refund for Tomás Amaro"]

// Replay forgets, lets go near 250px three times (2.6s apart, since a let go
// within 2s replaces the one before), then drags back through the learned
// width: the edge holds there while the hand moves on, then follows again.
function ResizableStage() {
  const [picked, setPicked] = useState(threads[0])
  const [width, setWidth] = useState<number | null>(null)
  const box = useRef<HTMLDivElement>(null)

  useReplay(() => {
    const handle = box.current?.querySelector("[data-slot=resizable-handle]")
    const group = handle?.parentElement
    if (!handle || !group) return
    forgetLearnedWidths(snapGroup)
    const left = group.getBoundingClientRect().left
    const h = handle.getBoundingClientRect()
    const y = h.top + h.height / 2
    const at = (px: number) => ({ x: left + px, y })
    const stops: (() => void)[] = []
    // Each drag starts from where the edge is when it begins.
    const dragTo = (when: number, widths: number[], step: number) =>
      window.setTimeout(() => {
        const now = handle.getBoundingClientRect()
        const from = { x: now.left + now.width / 2, y }
        const points = [from]
        let last = from
        for (const px of widths) {
          points.push(...path(last, at(px), 8))
          last = at(px)
        }
        stops.push(playDrag(handle, points, step))
      }, when)
    const timers = [
      dragTo(0, [250], 30),
      dragTo(2600, [256], 30),
      dragTo(5200, [252], 30),
      dragTo(7800, [190, 246, 262, 340], 45),
    ]
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      stops.forEach((stop) => stop())
    }
  })

  return (
    <Row>
      <div className="flex flex-col gap-2.5">
        <div ref={box} className="h-64">
          <SplitView id={snapGroup}>
            <SplitViewList label="Threads" onResize={(size) => setWidth(Math.round(size.inPixels))}>
              {threads.map((thread) => (
                <SplitViewItem key={thread} selected={thread === picked} onClick={() => setPicked(thread)}>
                  <span className="w-full truncate">{thread}</span>
                </SplitViewItem>
              ))}
            </SplitViewList>
            <SplitViewDetail>
              <h3 className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium">{picked}</h3>
              <p className="mt-1 text-sm text-muted-foreground">Last reply Fri 27 Nov, 17:40.</p>
            </SplitViewDetail>
          </SplitView>
        </div>
        <div className="flex items-center gap-3">
          <p className="flex-1 text-xs text-muted-foreground">
            Release near the same width three times and the edge snaps there. Pause 300ms to release it.
          </p>
          <span className="text-xs text-muted-foreground tabular-nums">{width === null ? "" : `${width}px`}</span>
          <Button variant="ghost" size="sm" onClick={() => forgetLearnedWidths(snapGroup)}>
            Forget learned width
          </Button>
        </div>
      </div>
    </Row>
  )
}

// Spinners -------------------------------------------------------------------

const spinners: { variant: SpinnerVariant; name: string }[] = [
  { variant: "ticks", name: "Ticks" },
  { variant: "ring", name: "Ring" },
  { variant: "dots", name: "Dots" },
  { variant: "bars", name: "Bars" },
  { variant: "pixels", name: "Pixels" },
  { variant: "arc", name: "Arc" },
]

// Replay starts every cycle again from the top.
function SpinnersStage() {
  const { run } = useStage()
  return (
    <Row>
      <div className="grid grid-cols-3 gap-x-5 gap-y-8 sm:grid-cols-6">
        {spinners.map(({ variant, name }) => (
          <div key={`${variant}-${run}`} className="flex flex-col items-center gap-3">
            <Spinner variant={variant} className="size-7" />
            <span className="text-xs text-muted-foreground">
              {name}
              {variant === "dots" && ", default"}
            </span>
          </div>
        ))}
      </div>
    </Row>
  )
}

// Reduced motion ---------------------------------------------------------------

const schools = ["Ericeira", "Carcavelos", "Sagres"]

const slides = [
  { name: "Bookings", description: "Every lesson booked this week." },
  { name: "Schools", description: "Ericeira, Carcavelos and Sagres." },
  { name: "Payouts", description: "Paid to instructors on Fridays." },
]

// The three layers, then what each moving thing does with reduced motion on.
const reducedLayers = [
  ["CSS", "Fades only. No travel or scale."],
  ["View Transitions", "An instant swap. No circle."],
  ["Canvas and WebGL", "One still frame, never a blank box."],
] as const

const reducedRules = [
  ["Moving highlights", "Tabs, Toggle Group and Segmented Control jump to the pick; list hover fades in place."],
  ["Content entering and leaving", "Only fades: 150ms in, 100ms out."],
  ["Genie", "No shape: menus fade in 150ms and out 100ms."],
  ["Springs", "Off: no Slider thumb spring, swaying tag or rubber stretch, no Switch squish."],
  ["Theme switch", "The theme swaps at once, no circle."],
  ["Page transitions", "Slides become fades."],
  ["Overlays scaling", "The fade stays, the scale from 0.96 goes."],
  ["Spinners", "The same variant, slowed to a 3s cycle."],
  ["Drum", "Only the active item shows. Nothing rolls or blurs."],
  ["Scroll wave", "Shows while scrolling, with no ripple and no easing."],
  ["Sidebar reflow, preview width, code panel", "Jump to the new size."],
  ["Sidebar scroll to the current page", "Placed at once, no glide."],
  ["Library tiles", "Do not wake: the miniature stays still on hover and focus."],
] as const

// A small page frame: Previous and Next slide the page in from the side it
// sits on, as the site's pages do; reduced motion fades it.
function PageSlide() {
  const [at, setAt] = useState(0)
  const [shown, setShown] = useState(0)
  const page = useRef<HTMLDivElement>(null)
  const latest = useRef(0)

  async function go(next: number) {
    const el = page.current
    if (!el || next === at) return
    const dir = next > at ? 1 : -1
    const run = ++latest.current
    setAt(next)
    const reduce = prefersReducedMotion(el)
    el.getAnimations().forEach((animation) => animation.cancel())
    const out = el.animate(
      [
        { opacity: 1, translate: "0 0" },
        { opacity: 0, translate: reduce ? "0 0" : `${-dir * 8}px 0` },
      ],
      { duration: motionMs("--duration-overlay", 100), easing: cssVariable("--ease-even"), fill: "forwards" }
    )
    await out.finished.catch(() => {})
    if (run !== latest.current) return
    flushSync(() => setShown(next))
    el.animate(
      [
        { opacity: 0, translate: reduce ? "0 0" : `${dir * 12}px 0` },
        { opacity: 1, translate: "0 0" },
      ],
      {
        duration: reduce ? motionMs("--duration-quick", 150) : motionMs("--duration-move", 300),
        easing: cssVariable("--ease-drum"),
        fill: "forwards",
      }
    )
  }

  useReplay(() => {
    void go((at + 1) % slides.length)
  })

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-xl border border-border">
      <div className="h-18 overflow-hidden px-4 py-3">
        <div ref={page} className="flex flex-col gap-1">
          <h3 className="text-sm font-medium">{slides[shown].name}</h3>
          <p className="text-sm text-muted-foreground">{slides[shown].description}</p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border px-2 py-1.5">
        <Button variant="ghost" size="sm" disabled={at === 0} onClick={() => void go(at - 1)}>
          Previous
        </Button>
        <Button variant="ghost" size="sm" disabled={at === slides.length - 1} onClick={() => void go(at + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}

// Four live pieces, side by side, under the stage's Reduced motion switch;
// then what every moving thing does with it on.
function ReducedMotionStage() {
  const [on, setOn] = useState(false)
  const [school, setSchool] = useState<string | null>(schools[0])
  const [open, setOpen] = useState(false)
  const [range, setRange] = useState(ranges[1])

  // Replay: the Switch flips, the Select opens and closes, the highlight
  // moves twice and the page slides (PageSlide).
  useReplay(() => {
    const before = document.activeElement
    return schedule([
      [0, () => (setOn((value) => !value), setRange(ranges[2]))],
      [500, () => setRange(ranges[0])],
      [1000, () => setRange(ranges[1])],
      [300, () => setOpen(true)],
      [1500, () => setOpen(false)],
      [1900, () => before instanceof HTMLElement && before.focus({ preventScroll: true })],
    ])
  })

  return (
    <>
      <Row label="Three layers">
        <dl className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-6 text-sm">
          {reducedLayers.map(([layer, what]) => (
            <div key={layer} className="col-span-2 grid grid-cols-subgrid border-t border-border py-2 first:border-t-0">
              <dt className="font-medium">{layer}</dt>
              <dd className="text-muted-foreground">{what}</dd>
            </div>
          ))}
        </dl>
      </Row>
      <Part label="Switch: squish, or a plain move">
        <Switch aria-label="Weather hold" checked={on} onCheckedChange={setOn} />
      </Part>
      <Part label="Select: scales, or a fade">
        <Select value={school} onValueChange={setSchool} open={open} onOpenChange={setOpen}>
          <SelectTrigger aria-label="School" className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {schools.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Part>
      <Part label="Moving highlight: glides, or jumps">
        <ToggleGroup
          aria-label="Range"
          variant="outline"
          value={[range]}
          onValueChange={(value) => {
            if (value[0]) setRange(value[0])
          }}
        >
          {ranges.map((name) => (
            <ToggleGroupItem key={name} value={name}>
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Part>
      <Part label="Page slide: slides, or fades">
        <div className="w-full">
          <PageSlide />
        </div>
      </Part>
      <Row label="With Reduced motion on">
        <dl className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-6 text-sm">
          {reducedRules.map(([thing, what]) => (
            <div key={thing} className="col-span-2 grid grid-cols-subgrid border-t border-border py-2">
              <dt className="font-medium">{thing}</dt>
              <dd className="text-muted-foreground">{what}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </>
  )
}

export {
  path,
  playDrag,
  CurvesStage,
  MovingHighlightStage,
  SpringsStage,
  GenieStage,
  DayAndNightStage,
  PageTransitionsStage,
  DrumStage,
  TooltipStage,
  TicksStage,
  SidebarStage,
  ResizableStage,
  SpinnersStage,
  ReducedMotionStage,
}

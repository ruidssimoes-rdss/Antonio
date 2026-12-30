"use client"

import * as React from "react"
import { cn } from "cn"
import type { PanelImperativeHandle } from "react-resizable-panels"

import {
  ArrowLeftIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  CloseIcon,
  MenuIcon,
  PanelLeftIcon,
  SearchIcon,
  SideSheetIcon,
  XIcon,
  type IconComponent,
} from "@/components/icons"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrandMark } from "@/components/ui/brand-mark"
import { ContextMenu, ContextMenuContent, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Button, buttonVariants } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Kbd } from "@/components/ui/kbd"
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { NavItem, NavItemChildren, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollEdge, ScrollProgress } from "@/components/ui/scroll-progress"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Text } from "@/components/ui/text"
import { useMergedRefs } from "@/components/ui/use-genie"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// App Shell: the frame of an app, in one look, strip: the window on the page colour, a 256 sidebar
// on it with no border or fill, and one panel on --sheet, 12 from the
// window's edges and 24 from the sidebar, its corner the card's: the only
// surface. No header bar. The sidebar: the brand's mark, a Search row that
// opens Command over the nav, the nav rows (Nav Item, look plain) centred
// between the top and the Settings row pinned at the foot. The panel pads
// 40 (16 on a phone). The trail is in the top strip (breadcrumb), never in
// the panel. The header (Page Header, look toprow: the page's own Search
// and actions, no Breadcrumb) is pinned to
// the panel's top, the panel's padding above it; the content scrolls under
// it, and a thin rule shows under the row once the content has scrolled
// (none at rest). The content sits in the space under the top row: centred
// both ways while it is shorter than that space, so it grows from the
// centre; taller, it starts 40 under the top row and scrolls. On a phone
// the content starts 24 under the top row and is never centred top to
// bottom. The panel scrolls itself, not the window. Below 768 the
// sidebar hides, the panel runs edge to edge, and a menu button at its top
// left opens the same rows in a Sheet. The right panel sits over the right
// of the page, a focused task (the takeover) covers the shell. On a phone
// the right panel and the takeover fill the screen with a Back control, the
// bars keep clear of the safe areas, and every control in the shell's own
// bars and sheets is at least 44 square. (Rail, the older icon sidebar
// look, was removed in 3.0.0.)
// brand.mark, a full mark (an app's own wordmark or lockup)
// drawn as given in the brand's slot, no square: its own width up to the
// slot's, 28 tall at most; the name is read to screen readers, not drawn.
// Folded or on a phone the logo shows if given, else the mark clipped to a
// 28 square from its start. In Strip: contentAlign "top" starts a table or
// a list right under the top row at every height (the gap the scrolling
// case uses); "center", the default, keeps forms and messages centred. An
// aside, a panel docked beside the content inside the Strip panel behind
// one full height thin rule (--size-aside, 360): a head on the top row's
// line (its title, one control), a body that scrolls on its own, a foot
// pinned at the bottom. Below 1024 it opens as a Sheet from the end, from
// an icon button in the top row. foot, a list of rows at the sidebar's foot
// (the account, or a theme switch then the account), 4 apart, each a nav
// row; a row with a menu opens it above. A row's action is one ghost icon
// button at its end, 28 square, with its own hover (the list's gliding one
// steps away while the pointer is on it). On a phone each row shows its
// icon only; the action stays beside it.
// The docked aside: its head, body and foot are one export,
// AppShellAsidePanel, which the aside and any review of it share. The body
// is full height: an Empty or an Error State in it sits centred top to
// bottom. aside.width is the content's own width, 280, 360 (the default),
// 480 or 560. The aside's start edge drags (Resizable, as the right panel)
// and lets go on the nearest of the four; double click goes back to the
// content's width, and the arrow keys on the focused edge step between the
// four. A width set by hand is kept per shell id. aside.closable puts Close
// (a ghost icon button) at the end of the head: closing gives the content
// its width back, and a toggle at the end of the top row (Show panel, Hide
// panel) brings it back; Esc inside the aside closes it too, and focus goes
// to the toggle. asideOpen and onAsideOpenChange control it from outside.
// aside.width "half" (added, for a document beside its record): the aside
// opens at half the panel and its edge drags anywhere between 280 and the
// main side's 320, with no snapping and nothing kept; double click goes
// back to half.
// aside.stepper puts "3 of 14" (quiet, mono) and Previous and Next (ghost
// icon buttons, chevrons up and down) before Close. Below 1024 the aside is
// a Sheet, as before.
// look "list" (added): a quiet list of names down the left, one thin rule, a
// 57 bar along the top with where you are, and the page beside them on the
// one background. No fills or cards in the frame: a row is its name
// (after its icon, with list.icons) and, if it has one, its count; the
// current page is in ink at 500. The list
// is 280 wide (list.width "wide": 380 from a 1280 window); groups of rows
// stand 20 apart; a row's own pages open under it, 16 in, while the page is
// in it. The account is the last thing in the list, on two lines, its menu
// above it. The bar holds the trail, then the page's tools (stripActions)
// and the strip's end. Folded (Cmd+B), the list leaves whole and its button
// moves to the start of the bar. The right panel, and the aside, are a column
// with a bar of its own, and the page gives them the room; under 1024 the
// panel fills the screen. Under 896 (1024 with scroll="page") the bar is the
// brand and Menu, which opens the list over the whole screen, and the
// page starts with its name and its tools.
// List in an app (list.icons, with an icon on every row) has a layout for a
// phone and one for a tablet. On a phone the page is a sheet on a sky, plain
// or the app's own picture (stage.picture). stage.children (a figure, a line
// of the day) stands on the picture and the sheet leaves it room: it pulls up
// over it or down off it, by its grip or its title, and stops at three
// heights. From 672 to 1280 there is one page, the width of the window. Both
// end in a bar of icons: the first four pages, Menu for the rest, and the
// page's one action as a round button. stage.keep leaves the picture and its figure
// over that page, for the one an app opens on. From 1280 it is the list, the
// bar and the page, which a kept picture opens. phoneLayout.footer (a record's main
// button) takes the bar's place where the page has a way back.
// Keyboard: a skip link to the main panel comes first; Cmd+B (Ctrl+B) folds
// the sidebar; Esc closes the takeover, else the right panel, and focus goes
// back to what opened it. The shell fills its parent: give it a height (the
// window's, h-svh, in an app).

type AppShellBrand = {
  name: string
  // An icon, drawn on a Brand Mark.
  logo?: React.ReactNode
  // List: the logo is a square of its own (a tile, a picture), drawn as given
  // with no Brand Mark under it.
  square?: boolean
  // A full mark, drawn as given in place of the logo and the name.
  mark?: React.ReactNode
  detail?: string
  // Strip: where the mark goes when clicked (the app's home). Without it the
  // mark is a picture, not a link.
  href?: string
  // Strip: a menu on the mark (Context Menu items), opened by a right click
  // or a long press. A plain click still goes to href.
  menu?: React.ReactNode
}

type AppShellNavItem = {
  label: string
  // The folded sidebar's icon for the row.
  icon?: IconComponent
  href?: string
  active?: boolean
  count?: string
  onSelect?: () => void
  // A group title: items with the same group sit under it, in the sidebar
  // and in the phone's switcher, in the order they come.
  group?: string
  /** A mark after the row's name (New, Updated). */
  badge?: React.ReactNode
  /** A section's pages (Strip): the section opens in place to show them, and folded its icon shows them on hover. List: they open under the row while the page is in it, and may hold pages of their own. */
  items?: AppShellNavItem[]
}

// A row at Strip's sidebar foot: a nav row, or with menu a row opening it above.
// action puts one icon button at the row's end (a theme switch beside the
// account), its own Tab stop after the row.
// detail (List) is the second line of the account: a role, a plan, an address.
// face (List) is the account's picture, an Avatar, before its name.
type AppShellFootRow = AppShellNavItem & { menu?: React.ReactNode; action?: AppShellAction; initials?: string; detail?: string; face?: React.ReactNode }

// List: the list's own options. top scrolls with the rows, over them; foot is
// pinned under them; content stands in for the rows and the foot, on a page
// whose list is its own. A phone shows none of the three.
type AppShellList = {
  width?: "default" | "wide"
  top?: React.ReactNode
  foot?: React.ReactNode
  content?: React.ReactNode
  // Each row's icon before its name, for an app someone works in all day. A
  // site's list, or one with rows under rows, stays names alone.
  icons?: boolean
  // The page's name in the bar is its h1. false on a site, where each page
  // draws its own title.
  heading?: boolean
}

// The docked aside's widths, from the narrowest; 360 is the default.
const asideWidths = [280, 360, 480, 560] as const

type AppShellAsideWidth = (typeof asideWidths)[number]

// Steps through the records the aside shows: "3 of 14", then Previous and Next.
type AppShellAsideStepper = {
  label: string
  previousLabel: string
  nextLabel: string
  // An end with no handler shows disabled (the first or last row).
  onPrevious?: () => void
  onNext?: () => void
}

// List: the views of the page (All, Upcoming, Past), one at a time, in a menu
// after the page's name: in the bar, and beside the title on a phone. label is
// what it is called ("Bookings view").
type AppShellViews = {
  label: string
  value: string
  options: { value: string; label: string; variant?: "destructive" }[]
  onValueChange: (value: string) => void
}

// Strip's docked panel beside the content.
type AppShellAside = {
  title: string
  // One control at the end of the head (a Segmented Control, a menu's trigger).
  control?: React.ReactNode
  // Pinned at the bottom (a message field and its send button).
  foot?: React.ReactNode
  children: React.ReactNode
  // The content's own width; 360 unless set. "half": half the panel, free to drag.
  width?: AppShellAsideWidth | "half"
  // "3 of 14" with Previous and Next, before Close.
  stepper?: AppShellAsideStepper
  // Close at the end of the head, and a toggle in the top row to bring it back.
  closable?: boolean
}

type AppShellAction = { label: string; icon: IconComponent; onClick: () => void }

// Every string App Shell puts on screen or in front of a screen reader, in
// English unless set. {title} and {name} are filled in.
const appShellLabels = {
  skipToMain: "Skip to main content",
  openMenu: "Open menu",
  menu: "Menu",
  search: "Search",
  searchDescription: "Go to a part of {name}",
  searchPlaceholder: "Go to",
  searchGroup: "Go to",
  searchEmpty: "Nothing matches that.",
  foldSidebar: "Fold sidebar",
  unfoldSidebar: "Expand sidebar",
  toggleSidebar: "Toggle Sidebar",
  sidebar: "Sidebar",
  sidebarDescription: "Displays the mobile sidebar.",
  back: "Back",
  backFrom: "Back from {title}",
  close: "Close",
  closeTitled: "Close {title}",
  closePanel: "Close panel",
  showPanel: "Show panel",
  hidePanel: "Hide panel",
  openPanel: "Open {title}",
  panelWidth: "Panel width",
  pullUp: "Pull the page up",
  pullDown: "Let the page down",
  account: "Account: {name}",
  section: "Section: {name}",
  sectionOpen: "{name}, open",
  sectionClosed: "{name}, closed",
  breadcrumb: "Breadcrumb",
}

type AppShellLabels = Record<keyof typeof appShellLabels, string>

const LabelsContext = React.createContext<AppShellLabels>(appShellLabels)

// An app's own link (Next's Link) for the nav's rows, and its own way to go
// to an address (the router's push) for Search; plain links and a full load
// otherwise.
type AppShellLink = React.ComponentType<React.ComponentProps<"a"> & { href: string }>
const RoutingContext = React.createContext<{ link?: AppShellLink; navigate?: (href: string) => void }>({})

function useLinkRender() {
  const { link: Link } = React.useContext(RoutingContext)
  return function linkTo(href?: string) {
    return Link && href && href !== "#" ? <Link href={href} /> : undefined
  }
}

function fill(text: string, values: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole)
}

// List: what the page stands on. picture fills the frame behind it; without
// one it is the theme's plain sky. crop is where the picture sits, as CSS
// writes it ("50% 100% / cover"), for a phone and a tablet. children
// stand on the picture: an App Shell Figure, and under it a drawing. keep
// leaves both over the page on a tablet, for the page an app opens on; every
// other page has the whole screen there, and so has an open record. On a
// desktop a kept picture opens the page; without keep there is none, and an
// App Shell Lead says what the figure says.
type AppShellStage = {
  picture?: { src: string; srcDark?: string; crop?: { phone?: string; tablet?: string } }
  children?: React.ReactNode
  keep?: boolean
}

type AppShellPhoneLayout = {
  // dock: a bar at the foot with the first four nav items and Menu, which
  // opens the sidebar as a Sheet. menu: the menu button at the top. Unset:
  // menu, and in List with list.icons the sheet and its bar.
  layout?: "menu" | "dock"
  // The page's one action, in the phone's top bar. The Page Header's own
  // actions then stay off the phone page, so it is not there twice. With
  // contentAlign fill it also brings the page's name and tools there.
  action?: AppShellAction
  // List: false leaves out the page's name and tools at the top of a phone
  // page, for pages that draw their own; "hidden" keeps the name for a screen
  // reader alone, over a record that opens with it.
  title?: boolean | "hidden"
  // List: a bar pinned at the foot of a phone page (added), for the one
  // figure and the one button a long form needs in reach (a total, Send). A
  // wider window leaves it out: there the button is in the bar, and that one
  // stays off the phone page.
  footer?: React.ReactNode
  // List: Back before the page's name, to the step before it in the trail: a
  // phone shows no trail. It comes on its own wherever that step leads
  // somewhere; false leaves it out.
  back?: boolean
}

type AppShellPanel = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  // List: false keeps the title for a screen reader, where the content opens
  // with it (a face and a name).
  showTitle?: boolean
  // List: one control at the end of the head, and what is pinned under the
  // content (a record's main button, a message's reply).
  control?: React.ReactNode
  foot?: React.ReactNode
  children: React.ReactNode
}

type AppShellTakeover = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  actions?: React.ReactNode
  children: React.ReactNode
}

const panelWidthKey = (id: string) => `antonio:app-shell:${id}:panel`
const foldKey = (id: string) => `antonio:app-shell:${id}:folded`
const foldEvent = "antonio:app-shell-fold"

// Strip's fold, kept per shell. The script runs as the shell's markup
// arrives, so a folded sidebar is folded on the first paint.
// Until the person folds or opens it themselves, the sidebar starts folded
// when keeping it open would leave the content under 1000 of room: the
// window less the 224 sidebar, the 12 margins either side and the 24 gap,
// less the docked aside (from 1024) when it shows. So a screen with an aside
// folds sooner than a list or a form. foldBelow (added) sets a fixed window
// width instead.
const foldRoom = 1000
const foldChrome = 224 + 12 * 2 + 24

function readFold(id: string): "1" | "0" | null {
  try {
    const stored = window.localStorage.getItem(foldKey(id))
    return stored === "1" || stored === "0" ? stored : null
  } catch {
    return null
  }
}

function subscribeFold(onChange: () => void) {
  window.addEventListener(foldEvent, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(foldEvent, onChange)
    window.removeEventListener("storage", onChange)
  }
}

// Room for Scroll Progress's ticks: while the area overflows, its content
// keeps 20 clear on the right, so the ticks never sit on a row's end (a
// count). On the box just inside the scroll area.
const tickGutter = "[[data-overflowing]>&]:pr-5"

// The sidebar's list, measured as the sidebar's markup arrives, so the
// gutter is in place on the first paint. The mark goes on the list's own box
// (Scroll Progress sets its attribute only once it runs) and comes off once
// it has.
const firstGutter = "data-tick-gutter:pr-5"
const gutterScript = `(function(s){if(s)s.querySelectorAll("[data-gutter-list]").forEach(function(l){var v=l.parentElement;if(v.scrollHeight-v.clientHeight>1)l.setAttribute("data-tick-gutter","")})})(document.currentScript&&document.currentScript.parentElement)`

// asideWidth: the docked aside's width when it shows (0 for none, -1 for
// half), read the same way as the shell does, so nothing jumps on load.
const foldScript = (id: string, foldedBelow: number | undefined, asideWidth: number) =>
  `try{var p=document.currentScript.parentElement,v=localStorage.getItem(${JSON.stringify(foldKey(id))}),w=p.offsetWidth,a=${asideWidth};if(w<64*parseFloat(getComputedStyle(document.documentElement).fontSize))a=0;else if(a<0)a=(w-${foldChrome})/2;else if(a){var s=+localStorage.getItem(${JSON.stringify(asideWidthKey(id))});if([${asideWidths.join(",")}].indexOf(s)>-1)a=s}if(v==="1"||(v!=="0"&&${foldedBelow === undefined ? `w-${foldChrome}-a<${foldRoom}` : `w<${foldedBelow}`}))p.setAttribute("data-folded","")}catch(e){}`

// Whether a scroll area's content runs on under its foot (it is not at its
// end), and whether that has been measured once, so the foot's line shows
// at once on arrival and fades only on a change the user makes.
function useRunsOn(viewport: HTMLElement | null) {
  const [runsOn, setRunsOn] = React.useState(false)
  const [settled, setSettled] = React.useState(false)
  React.useEffect(() => {
    if (!viewport) return
    const update = () => setRunsOn(viewport.scrollTop + viewport.clientHeight < viewport.scrollHeight - 1)
    update()
    const frame = window.requestAnimationFrame(() => setSettled(true))
    viewport.addEventListener("scroll", update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(viewport)
    for (const child of viewport.children) observer.observe(child)
    return () => {
      window.cancelAnimationFrame(frame)
      viewport.removeEventListener("scroll", update)
      observer.disconnect()
    }
  }, [viewport])
  return { runsOn, settled }
}

// The line above a pinned foot: a Separator across the panel, shown while
// the content runs on under the foot (as the top row's rule shows once the
// content has scrolled under it). It takes no room.
function FootRule({ runsOn, settled }: { runsOn: boolean; settled: boolean }) {
  return (
    <Separator
      aria-hidden="true"
      data-shown={runsOn || undefined}
      className={cn(
        "absolute inset-x-0 top-0 opacity-0 data-shown:opacity-100",
        settled && "transition-opacity duration-quick ease-even motion-reduce:transition-none"
      )}
    />
  )
}

// A tooltip at the right of a folded row or icon button.
function RailTip({ label, row, side = "right", children }: { label: string; row?: boolean; side?: "right" | "top"; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger {...(row && { "data-slot": "nav-item" })} render={children} />
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  )
}

const asideWidthKey = (id: string) => `antonio:app-shell:${id}:aside`

// The aside's width set by hand, if any.
function readAsideWidth(id: string): AppShellAsideWidth | null {
  try {
    const stored = Number(window.localStorage.getItem(asideWidthKey(id)))
    return asideWidths.find((width) => width === stored) ?? null
  } catch {
    return null
  }
}

function keepAsideWidth(id: string, width: AppShellAsideWidth | null) {
  try {
    if (width === null) window.localStorage.removeItem(asideWidthKey(id))
    else window.localStorage.setItem(asideWidthKey(id), String(width))
  } catch {}
}

const noStore = () => () => {}

function nearestAsideWidth(width: number): AppShellAsideWidth {
  return asideWidths.reduce<AppShellAsideWidth>((best, each) => (Math.abs(each - width) < Math.abs(best - width) ? each : best), 360)
}

// The docked aside's parts: the head on the top row's line (its title, one
// control, the stepper, Close), a full height body that scrolls on its own
// (a thin rule under the head once scrolled; an Empty or Error State in it
// centred top to bottom), and a foot pinned at the bottom. It fills its
// box; width sets one of the four widths on it, for a review outside a shell.
function AppShellAsidePanel({
  aside,
  titleId,
  width,
  onClose,
  className,
}: {
  aside: AppShellAside
  titleId?: string
  width?: AppShellAsideWidth
  onClose?: () => void
  className?: string
}) {
  const [scrolled, setScrolled] = React.useState(false)
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  const foot = useRunsOn(aside.foot ? viewport : null)
  const labels = React.useContext(LabelsContext)
  const { stepper } = aside
  return (
    <div
      data-slot="app-shell-aside-panel"
      data-width={width}
      style={width ? { width } : undefined}
      className={cn("flex h-full min-h-0 min-w-0 flex-col", width && "shrink-0", className)}
    >
      <div
        data-slot="app-shell-aside-head"
        data-scrolled={scrolled || undefined}
        // Its top on the top row's line: 24 in a compact shell up to 1680.
        className="shrink-0 border-b border-transparent px-6 pt-10 pb-3.75 transition-colors duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none group-data-[gutter=compact]/app-shell:pt-6 @wide/app-shell:group-data-[gutter=compact]/app-shell:pt-10"
      >
        <div className="@container/aside-head flex h-7 items-center gap-3">
          <h2 id={titleId} className="min-w-0 flex-1 truncate text-sm font-medium">
            {aside.title}
          </h2>
          {aside.control}
          {stepper && (
            <div data-slot="app-shell-aside-stepper" className="flex shrink-0 items-center gap-2">
              {/* At 280 the count is read, not drawn, so the title keeps its room. */}
              <Text variant="quiet" mono className="whitespace-nowrap @max-3xs/aside-head:sr-only">
                {stepper.label}
              </Text>
              <div className="flex items-center">
                <Button variant="ghost" size="icon" aria-label={stepper.previousLabel} onClick={stepper.onPrevious} disabled={!stepper.onPrevious}>
                  <ChevronUpIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label={stepper.nextLabel} onClick={stepper.onNext} disabled={!stepper.onNext}>
                  <ChevronDownIcon />
                </Button>
              </div>
            </div>
          )}
          {aside.closable && (
            <Button variant="ghost" size="icon" aria-label={labels.closePanel} onClick={onClose}>
              <CloseIcon />
            </Button>
          )}
        </div>
      </div>
      <ScrollProgress
        className="min-h-0 flex-1"
        viewportRef={setViewport}
        onScrollCapture={(event) => {
          const target = event.target
          if (target instanceof HTMLElement && target.dataset.slot === "scroll-progress-viewport") setScrolled(target.scrollTop > 0)
        }}
      >
        <div
          data-slot="app-shell-aside-body"
          className="flex min-h-full flex-col px-6 pt-6 pb-6 *:data-[slot=empty]:my-auto *:data-[slot=error-state]:my-auto"
        >
          {aside.children}
        </div>
      </ScrollProgress>
      {aside.foot && (
        <div data-slot="app-shell-aside-foot" className="relative shrink-0 px-6 pt-3 pb-10">
          <FootRule {...foot} />
          {aside.foot}
        </div>
      )}
    </div>
  )
}

function readPanelWidth(id: string) {
  if (typeof window === "undefined") return 360
  try {
    const stored = Number(window.localStorage.getItem(panelWidthKey(id)))
    return stored >= 280 ? stored : 360
  } catch {
    return 360
  }
}

// A full mark (brand.mark): drawn as given, its own width up to the slot's
// and 28 tall at most. Compact (folded, a phone) it is clipped to a 28
// square from its start. The name is its label; it is not drawn twice.
function AppShellFullMark({ brand, compact }: { brand: AppShellBrand; compact?: boolean }) {
  return (
    <span
      role="img"
      aria-label={brand.name}
      data-slot="app-shell-mark"
      className={cn(
        "flex h-7 shrink-0 items-center overflow-hidden [&>img]:h-full [&>img]:w-auto [&>svg]:h-full [&>svg]:w-auto",
        compact ? "w-7 [&>*]:max-w-none" : "max-w-full min-w-0 [&>*]:max-h-full [&>*]:max-w-full"
      )}
    >
      {brand.mark}
    </span>
  )
}

// Go to a section: its own handler, or its address.
function goTo(item: AppShellNavItem | undefined, navigate?: (href: string) => void) {
  if (!item) return
  if (item.onSelect) item.onSelect()
  else if (item.href) (navigate ?? ((href: string) => window.location.assign(href)))(item.href)
}

// On a phone the right panel and the takeover fill the screen, with Back.
function PhoneScreenBar({
  onBack,
  backLabel,
  children,
  backRef,
}: {
  onBack: () => void
  backLabel: string
  children: React.ReactNode
  backRef?: React.Ref<HTMLButtonElement>
}) {
  const labels = React.useContext(LabelsContext)
  return (
    <div className="shrink-0 border-b border-border pt-[env(safe-area-inset-top)]">
      <div className="flex h-14 items-center gap-1 px-1.5 [&_[data-slot=button]]:min-h-11">
        <Button ref={backRef} variant="ghost" className="h-11 gap-1 pr-3 pl-2" aria-label={backLabel} onClick={onBack}>
          <ChevronLeftIcon />
          {labels.back}
        </Button>
        {children}
      </div>
    </div>
  )
}

// The right panel's own head: title, description and Close.
function PanelHead({
  title,
  description,
  onClose,
  headingRef,
}: {
  title: string
  description?: string
  onClose: () => void
  headingRef?: React.Ref<HTMLHeadingElement>
}) {
  const labels = React.useContext(LabelsContext)
  return (
    <div className="flex shrink-0 items-start gap-3 border-b border-border px-5 py-3">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 ref={headingRef} tabIndex={-1} className="truncate text-sm font-medium outline-none">
          {title}
        </h2>
        {description && <p className="truncate text-sm text-muted-foreground">{description}</p>}
      </div>
      <Button variant="ghost" size="icon-sm" aria-label={labels.closePanel} onClick={onClose}>
        <XIcon />
      </Button>
    </div>
  )
}

// Strip: one nav row, no icon, its count as plain text at the end.
function StripNavRow({ item, onPicked, className }: { item: AppShellNavItem; onPicked?: () => void; className?: string }) {
  const { label, href = "#", active, count, badge, onSelect } = item
  const link = useLinkRender()
  return (
    <NavItem
      look="plain"
      className={className}
      href={href}
      render={link(href)}
      active={active}
      onClick={(event) => {
        if (onSelect) {
          event.preventDefault()
          onSelect()
        }
        onPicked?.()
      }}
    >
      <span className="truncate">{label}</span>
      {badge && <span className="ml-auto flex shrink-0 items-center">{badge}</span>}
      {count && <NavItemTrailing>{count}</NavItemTrailing>}
    </NavItem>
  )
}

// Strip: a row at the sidebar's foot, a nav row's height and hover. With a
// menu it opens the menu above. Compact (a phone) it shows its icon only.
// With an action, its icon button follows the row on the same line.
function StripFootRow({ row, compact, onPicked }: { row: AppShellFootRow; compact?: boolean; onPicked?: () => void }) {
  const { action } = row
  if (!action) return <StripFootRowItem row={row} compact={compact} onPicked={onPicked} />
  // While the action is hovered or keyboard focused, the row's own label and
  // icon dim to 50 percent, so it is clear the click goes to the button.
  return (
    <div
      data-slot="app-shell-foot-row"
      className={cn(
        "flex min-w-0 items-center gap-1",
        "[&_[data-slot=nav-item]>*]:transition-opacity [&_[data-slot=nav-item]>*]:duration-quick [&_[data-slot=nav-item]>*]:ease-even motion-reduce:[&_[data-slot=nav-item]>*]:transition-none",
        "[@media(hover:hover)]:has-[[data-foot-action]:hover]:[&_[data-slot=nav-item]>*]:opacity-50 has-[[data-foot-action]:focus-visible]:[&_[data-slot=nav-item]>*]:opacity-50"
      )}
    >
      <StripFootRowItem row={row} compact={compact} onPicked={onPicked} />
      <Button
        variant="ghost"
        size="icon"
        data-fluid-skip=""
        data-foot-action=""
        aria-label={action.label}
        onClick={action.onClick}
        className="rounded-md text-muted-foreground hover:bg-sidebar-hover"
      >
        <action.icon />
      </Button>
    </div>
  )
}

function StripFootRowItem({ row, compact, onPicked }: { row: AppShellFootRow; compact?: boolean; onPicked?: () => void }) {
  const { label, icon: Icon, count, menu, initials } = row
  const iconOnly = compact && (Icon || initials)
  const inner = (
    <>
      {initials && <RailFace item={row} />}
      {iconOnly ? !initials && Icon && <Icon /> : <span className="truncate">{label}</span>}
      {count && !iconOnly && <NavItemTrailing>{count}</NavItemTrailing>}
    </>
  )
  if (!menu) {
    if (!iconOnly && !initials) return <StripNavRow item={row} onPicked={onPicked} />
    return (
      <NavItem
        look="plain"
        href={row.href ?? "#"}
        active={row.active}
        aria-label={label}
        className="[&_svg]:size-4"
        onClick={(event) => {
          if (row.onSelect) {
            event.preventDefault()
            row.onSelect()
          }
          onPicked?.()
        }}
      >
        {inner}
      </NavItem>
    )
  }
  return (
    <DropdownMenu>
      {/* Keeps the row's slot, so the list's one hover glides to it too. */}
      <DropdownMenuTrigger
        data-slot="nav-item"
        render={<NavItem look="plain" render={<button type="button" />} aria-label={iconOnly ? label : undefined} className="[&_svg]:size-4" />}
      >
        {inner}
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-56">
        {menu}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Strip's sidebar (since the nav rethink): a tree under the top strip. Each
// nav item is a section; a section with items opens in place, its pages
// indented 12 under it, one section open at a time. Once a page is current
// the other sections go quiet. The nav starts level with the panel's top and
// scrolls on its own; the foot (Settings and the account, or the site's own
// rows) sits at the bottom. On a phone (compact, in the menu's Sheet) the
// mark comes first and the strip's end (a theme switch) sits over the foot.
type StripRows = {
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel: string
  settings?: AppShellNavItem
  foot?: AppShellFootRow[]
  end?: React.ReactNode
  navScroll?: "list" | "section"
}

// The section holding the current page, else the current section itself.
function currentSection(nav: AppShellNavItem[]) {
  return nav.find((item) => item.active || item.items?.some((page) => page.active))
}

function currentPage(nav: AppShellNavItem[]) {
  for (const item of nav) {
    const page = item.items?.find((child) => child.active)
    if (page) return page
  }
  return undefined
}

function StripSectionRow({
  item,
  open,
  quiet,
  onToggle,
  onPicked,
  section,
}: {
  item: AppShellNavItem
  open: boolean
  quiet: boolean
  onToggle: () => void
  onPicked?: () => void
  section?: (element: HTMLDivElement | null) => void
}) {
  const labels = React.useContext(LabelsContext)
  const { label, href, active, count, items, onSelect } = item
  const hasPages = Boolean(items && items.length > 0)
  const current = active && !currentPage([item])
  const link = useLinkRender()
  return (
    <>
      <NavItem
        look="plain"
        href={href ?? "#"}
        active={current}
        aria-expanded={hasPages ? open : undefined}
        render={href || !hasPages ? link(href) : <button type="button" />}
        onClick={(event) => {
          if (onSelect) {
            event.preventDefault()
            onSelect()
          }
          if (hasPages) {
            // An open section closes and stays where the reader is. A closed
            // one opens, on the way to its own page when it has one.
            if (open || !href) {
              event.preventDefault()
              onToggle()
              return
            }
            onToggle()
          }
          onPicked?.()
        }}
        className={cn(quiet && !open && "text-muted-foreground", open && "text-foreground")}
      >
        <span className="truncate">{label}</span>
        {count && !hasPages && <NavItemTrailing>{count}</NavItemTrailing>}
        {hasPages && (
          <ChevronRightIcon
            aria-hidden="true"
            data-open={open || undefined}
            className="ml-auto size-4 shrink-0 text-quiet-foreground transition-[rotate,color] duration-quick ease-drum data-open:rotate-90 motion-reduce:transition-none"
          />
        )}
        {hasPages && <span className="sr-only">{fill(open ? labels.sectionOpen : labels.sectionClosed, { name: label })}</span>}
      </NavItem>
      {hasPages && open && !section && (
        <NavItemChildren aria-label={label}>
          <GroupedPages pages={items!} onPicked={onPicked} />
        </NavItemChildren>
      )}
      {hasPages && open && section && (
        // Its own scroll, as tall as its pages and no taller than the room
        // the other rows leave; its own hover, measured inside the scroll.
        <ScrollProgress className="-mx-1 min-h-0 shrink" viewportRef={section} ticks={false}>
          <NavItemChildren aria-label={label} className="px-1">
            <NavList hover="sidebar">
              <GroupedPages pages={items!} onPicked={onPicked} />
            </NavList>
          </NavItemChildren>
        </ScrollProgress>
      )}
    </>
  )
}

// Which section the tree holds open. A section opens on its own only when
// one of its pages is current: arriving on a section's own index (from a
// link, Search or the landing) leaves the tree closed, and the index shows
// the pages. Clicking a closed section's row still opens it on the way to
// its index. A page picked elsewhere (Search, a link in the page) opens
// its section. Leaving for another section folds the one left open, so
// only the current page's section stays open.
function useOpenSection(current: AppShellNavItem | undefined) {
  const holding = current && currentPage([current]) ? current.label : undefined
  const [open, setOpen] = React.useState<string | undefined>(holding)
  const [was, setWas] = React.useState({ holding, section: current?.label })
  if (was.holding !== holding || was.section !== current?.label) {
    setWas({ holding, section: current?.label })
    // The section left folds. One opened on the way out (its own row,
    // clicked from another section) stays open on its index.
    if (holding) setOpen(holding)
    else if (open !== undefined && open === was.section) setOpen(undefined)
  }
  return [open, setOpen] as const
}

// Scrolls a list so its current row sits in the middle, when it is out of
// view (a long section opened on a page far down its list).
function revealCurrent(viewport: HTMLElement | null) {
  const row = viewport?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!viewport || !row) return
  const box = viewport.getBoundingClientRect()
  const { top, bottom, height } = row.getBoundingClientRect()
  // A row under the list's faded edges counts as out of view.
  if (top >= box.top + height && bottom <= box.bottom - height) return
  // A card still growing in is scaled: measure in its own pixels.
  const scale = box.height / viewport.offsetHeight || 1
  viewport.scrollTop += (top + height / 2 - (box.top + box.bottom) / 2) / scale
}

// The flyout's list, once it is laid out.
function revealSoon(viewport: HTMLElement | null) {
  if (viewport) requestAnimationFrame(() => revealCurrent(viewport))
}

function StripTree({
  nav,
  navLabel,
  onPicked,
  section,
}: {
  nav: AppShellNavItem[]
  navLabel: string
  onPicked?: () => void
  // navScroll "section": the open section's pages scroll in a list of their
  // own, so the sections' rows above and below it never leave the sidebar.
  section?: (element: HTMLDivElement | null) => void
}) {
  const current = currentSection(nav)
  const [open, setOpen] = useOpenSection(current)
  const quiet = Boolean(current)
  return (
    <nav aria-label={navLabel} className={cn(section && "flex h-full min-h-0 flex-col")}>
      <NavList hover="sidebar" className={cn(section && "min-h-0 flex-1 *:data-[slot=nav-item]:shrink-0")}>
        {nav.map((item) => (
          <StripSectionRow
            key={item.label}
            item={item}
            open={open === item.label}
            quiet={quiet && item !== current}
            onToggle={() => setOpen((was) => (was === item.label ? undefined : item.label))}
            onPicked={onPicked}
            section={section}
          />
        ))}
      </NavList>
    </nav>
  )
}

// A section's pages in the sidebar tree. Pages that share a `group` fold
// under a row of their own, one level in, and one group is open at a time,
// as with sections: the current page's group opens on its own, a click on a
// group's row opens it or closes it. Pages with no group stay plain rows.
// A group's row is a nav row like the pages, so the list's hover reaches it.
function GroupedPages({ pages, onPicked }: { pages: AppShellNavItem[]; onPicked?: () => void }) {
  const labels = React.useContext(LabelsContext)
  const holding = pages.find((page) => page.active)?.group
  const [open, setOpen] = React.useState<string | undefined>(holding)
  const [wasHolding, setWasHolding] = React.useState(holding)
  if (wasHolding !== holding) {
    setWasHolding(holding)
    if (holding) setOpen(holding)
  }
  const out: React.ReactNode[] = []
  let last: string | undefined
  for (const page of pages) {
    const group = page.group
    if (group && group !== last) {
      const shown = open === group
      out.push(
        <NavItem
          key={`group ${group}`}
          look="plain"
          aria-expanded={shown}
          render={<button type="button" />}
          onClick={() => setOpen((was) => (was === group ? undefined : group))}
          className={cn("in-data-[slot=nav-item-children]:pl-5.5", shown && "text-foreground")}
        >
          <span className="truncate">{group}</span>
          <ChevronRightIcon
            aria-hidden="true"
            data-open={shown || undefined}
            className="ml-auto size-4 shrink-0 text-quiet-foreground transition-[rotate,color] duration-quick ease-drum data-open:rotate-90 motion-reduce:transition-none"
          />
          <span className="sr-only">{fill(shown ? labels.sectionOpen : labels.sectionClosed, { name: group })}</span>
        </NavItem>
      )
    }
    last = group
    if (group && open !== group) continue
    out.push(
      <StripNavRow
        key={page.label}
        item={page}
        onPicked={onPicked}
        className={group ? "in-data-[slot=nav-item-children]:pl-8.5" : "in-data-[slot=nav-item-children]:pl-5.5"}
      />
    )
  }
  return out
}

// The folded rail's flyout: a section's pages with a title over each run of
// pages that share a group, in the order they come. Pages with no group get
// no title.
function withGroupTitles(pages: AppShellNavItem[], row: (page: AppShellNavItem) => React.ReactNode, indent: string) {
  const out: React.ReactNode[] = []
  let last: string | undefined
  for (const page of pages) {
    if (page.group && page.group !== last) {
      out.push(
        <span
          key={`group ${page.group}`}
          data-slot="nav-group-title"
          className={cn("flex h-7 shrink-0 items-end pb-1.5 text-xs text-muted-foreground select-none not-first:mt-2", indent)}
        >
          {page.group}
        </span>
      )
    }
    last = page.group
    out.push(row(page))
  }
  return out
}

function StripFoot({ foot, settings, compact, onPicked }: { foot?: AppShellFootRow[]; settings?: AppShellNavItem; compact?: boolean; onPicked?: () => void }) {
  const rows: AppShellFootRow[] = foot && foot.length > 0 ? foot : settings ? [settings] : []
  if (rows.length === 0) return null
  return (
    <NavList hover="sidebar">
      {rows.map((row) => (
        <StripFootRow key={row.label} row={row} compact={compact} onPicked={onPicked} />
      ))}
    </NavList>
  )
}

function StripSidebar({
  brand,
  nav,
  navLabel,
  settings,
  foot,
  end,
  navScroll = "list",
  compact,
  onPicked,
  onViewport,
}: StripRows & {
  compact?: boolean
  onPicked?: () => void
  // The list's scroll area, for the shell's edge ticks:
  // set, the ticks sit on the panel's edge instead of inside the list, and
  // the list keeps its full width.
  onViewport?: (element: HTMLDivElement | null) => void
}) {
  const sidebar = React.useRef<HTMLDivElement>(null)
  // Scroll Progress has measured by now (its effect runs first), so the
  // first paint's gutter mark gives way to its own.
  React.useEffect(() => {
    sidebar.current?.querySelector("[data-tick-gutter]")?.removeAttribute("data-tick-gutter")
  }, [])
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  // On the first paint, and again whenever the current page changes (a link
  // in the page or Search picking one far down a long list).
  const here = currentPage(nav)?.href ?? currentSection(nav)?.href
  React.useLayoutEffect(() => revealCurrent(viewport), [viewport, here])
  React.useEffect(() => onViewport?.(viewport), [onViewport, viewport])
  const edge = Boolean(onViewport)
  return (
    <div ref={sidebar} data-slot="app-shell-strip-sidebar" className="flex h-full min-h-0 flex-col gap-6">
      {compact && (
        <div className="flex h-7 shrink-0 items-center px-2.5">
          {brand.mark ? (
            <AppShellFullMark brand={brand} />
          ) : (
            <BrandMark size="sm" look="plain" role="img" aria-label={brand.name}>
              {brand.logo}
            </BrandMark>
          )}
        </div>
      )}
      {navScroll === "section" && !compact ? (
        <div className="-m-1 flex min-h-0 flex-1 flex-col p-1">
          <StripTree nav={nav} navLabel={navLabel} onPicked={onPicked} section={setViewport} />
        </div>
      ) : edge ? (
        <ScrollProgress className="-m-1 min-h-0 flex-1" viewportRef={setViewport} ticks={false}>
          <div className="p-1">
            <StripTree nav={nav} navLabel={navLabel} onPicked={onPicked} />
          </div>
        </ScrollProgress>
      ) : (
        <ScrollProgress className="min-h-0 flex-1" viewportRef={setViewport}>
          <div data-gutter-list="" suppressHydrationWarning className={cn(tickGutter, firstGutter)}>
            <StripTree nav={nav} navLabel={navLabel} onPicked={onPicked} />
          </div>
        </ScrollProgress>
      )}
      <div className="flex shrink-0 flex-col gap-0.5">
        {compact && end && <div className="flex items-center justify-between pl-2.5">{end}</div>}
        <StripFoot foot={foot} settings={settings} onPicked={onPicked} />
      </div>
      {!compact && <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: gutterScript }} />}
    </div>
  )
}

// A folded row's face: its icon, else the first letter of its name. A foot
// row with initials shows them on a small Avatar.
function RailFace({ item }: { item: AppShellFootRow }) {
  if (item.initials)
    return (
      <Avatar className="size-5">
        <AvatarFallback className="text-tag">{item.initials}</AvatarFallback>
      </Avatar>
    )
  const Icon = item.icon
  return Icon ? <Icon /> : <span aria-hidden="true" className="text-xs font-medium">{item.label.slice(0, 1)}</span>
}

const railRow = "size-7 justify-center px-0 [&_svg]:size-4"

function pick(item: AppShellNavItem) {
  return (event: React.MouseEvent) => {
    if (item.onSelect) {
      event.preventDefault()
      item.onSelect()
    }
  }
}

// A folded section: its icon. A click goes to the section's own page and
// the sidebar stays folded; hovering (or focusing) it opens a card at its
// right with only that section's pages. A section without pages names
// itself in a tooltip.
function RailSection({ item }: { item: AppShellNavItem }) {
  const pages = item.items ?? []
  const current = item.active || pages.some((page) => page.active)
  const link = useLinkRender()
  const to = item.href ?? pages[0]?.href ?? "#"
  const row = (
    <NavItem look="plain" href={to} render={link(to)} active={current} aria-label={item.label} onClick={pick(item)} className={railRow} />
  )
  if (pages.length === 0)
    return (
      <RailTip label={item.label} row>
        {React.cloneElement(row, {}, <RailFace item={item} />)}
      </RailTip>
    )
  return (
    <HoverCard>
      <HoverCardTrigger data-slot="nav-item" closeDelay={160} render={row}>
        <RailFace item={item} />
      </HoverCardTrigger>
      <HoverCardContent side="right" align="start" sideOffset={10} alignOffset={0} className="w-56 p-0">
        <div className="flex h-9 items-center justify-between px-3 text-sm font-medium">
          <span className="truncate">{item.label}</span>
          {item.count && <span className="text-xs font-normal text-muted-foreground tabular-nums">{item.count}</span>}
        </div>
        <ScrollProgress className="max-h-120" viewportRef={revealSoon}>
          <div className={cn("px-1 pb-1", tickGutter)}>
            <NavList>
              {withGroupTitles(pages, (page) => (
                <StripNavRow key={page.label} item={page} />
              ), "pl-2")}
            </NavList>
          </div>
        </ScrollProgress>
      </HoverCardContent>
    </HoverCard>
  )
}

// Strip folded: one icon wide. The sections as icons, from the panel's top;
// the foot rows as icons (the account as its avatar) at the bottom.
function StripRail({ nav, navLabel, settings, foot }: StripRows) {
  const footRows: AppShellFootRow[] = foot && foot.length > 0 ? foot : settings ? [settings] : []
  return (
    <div data-slot="app-shell-strip-rail" className="flex h-full min-h-0 w-7 flex-col items-center justify-between gap-6">
      <nav aria-label={navLabel} className="min-h-0">
        <NavList hover="sidebar">
          {nav.map((item) => (
            <RailSection key={item.label} item={item} />
          ))}
        </NavList>
      </nav>
      {footRows.length > 0 && (
        <NavList hover="sidebar" className="items-center">
          {footRows.map((row) => (
            <React.Fragment key={row.label}>
              {row.menu ? (
                <DropdownMenu>
                  <RailTip label={row.label} row>
                    <DropdownMenuTrigger
                      render={<NavItem look="plain" render={<button type="button" />} aria-label={row.label} className={railRow} />}
                    >
                      <RailFace item={row} />
                    </DropdownMenuTrigger>
                  </RailTip>
                  <DropdownMenuContent side="right" align="end" className="w-56">
                    {row.menu}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <RailTip label={row.label} row>
                  <NavItem look="plain" href={row.href ?? "#"} active={row.active} aria-label={row.label} onClick={pick(row)} className={railRow}>
                    <RailFace item={row} />
                  </NavItem>
                </RailTip>
              )}
            </React.Fragment>
          ))}
        </NavList>
      )}
    </div>
  )
}

// The strip's mark as a link home: the app's own link (Next's Link on the
// site) when one is given, so it moves without a reload.
function StripHomeLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const { link: Link } = React.useContext(RoutingContext)
  const className =
    "flex rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
  return Link ? (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} aria-label={label} className={className}>
      {children}
    </a>
  )
}

// List: a row's look, for the list's own rows and for rows an app puts in
// its place. Its size is set beside it: 28 with a mouse, 44 under a finger.
const listFocus = "outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid"
const appShellListRow = cn(
  "flex w-full items-center justify-between gap-3 rounded-md text-left text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-[current]:font-medium aria-[current]:text-foreground motion-reduce:transition-none",
  listFocus
)
const listText = "text-[length:var(--text-nav)] leading-(--text-nav--line-height)"
const listLead = "text-[length:var(--text-nav-lead)] leading-(--text-nav-lead--line-height)"
const listTool = cn(
  "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-quiet-foreground transition-colors duration-quick ease-even hover:bg-muted hover:text-muted-foreground motion-reduce:transition-none pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-2 [&_svg]:size-4",
  listFocus
)
const listTouchTool = cn("inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground [&_svg]:size-6", listFocus)

// Where the list shows: from 896 of the shell's own width; from 1024 of the
// window when the page scrolls the window (scroll="page"), which leaves no box
// for a container query and keeps fixed things on the page fixed to the window.
const listAt = {
  inside: {
    list: "@max-4xl/app-shell:hidden",
    wide: "@max-4xl/app-shell:hidden",
    phone: "@4xl/app-shell:hidden",
    bar: "@4xl/app-shell:h-14.25 @4xl/app-shell:px-5",
    page: "@4xl/app-shell:pt-11.25 @4xl/app-shell:pr-5 @4xl/app-shell:pl-7",
    foot: "@4xl/app-shell:pr-5 @4xl/app-shell:pb-5 @4xl/app-shell:pl-7",
  },
  page: {
    list: "max-lg:hidden",
    wide: "max-lg:hidden",
    phone: "lg:hidden",
    bar: "lg:h-14.25 lg:px-5",
    page: "lg:pt-11.25 lg:pr-5 lg:pl-7",
    foot: "lg:pr-5 lg:pb-5 lg:pl-7",
  },
  // On the stage: a sheet over the sky on a phone, one page the width of the
  // window on a tablet, and from 1280 the list with the page beside it. phone
  // is what shows under that.
  stage: {
    list: "@max-7xl/app-shell:hidden",
    wide: "@max-7xl/app-shell:hidden",
    phone: "@7xl/app-shell:hidden",
    bar: "@max-7xl/app-shell:hidden @7xl/app-shell:h-14.25 @7xl/app-shell:px-5",
    page: "@max-7xl/app-shell:px-5 @max-7xl/app-shell:pt-3 @max-7xl/app-shell:pb-6 @7xl/app-shell:pt-11.25 @7xl/app-shell:pr-5 @7xl/app-shell:pl-7",
    foot: "@max-7xl/app-shell:px-5 @7xl/app-shell:pr-5 @7xl/app-shell:pb-5 @7xl/app-shell:pl-7",
    column: "@max-7xl/app-shell:absolute @max-7xl/app-shell:inset-x-0 @max-7xl/app-shell:bottom-0 @max-7xl/app-shell:z-10 @max-7xl/app-shell:overflow-hidden @max-7xl/app-shell:bg-sheet @max-7xl/app-shell:[--background:var(--sheet)] @max-2xl/app-shell:rounded-t-sheet @max-2xl/app-shell:shadow-sheet @7xl/app-shell:h-full @7xl/app-shell:flex-1",
  },
}

const listInset = ["", "pl-4", "pl-8"]

// List: an icon button of the frame's own, named in a tooltip.
function ListTool({ label, children, ...props }: { label: string } & React.ComponentProps<"button">) {
  return (
    <Tooltip>
      <TooltipTrigger render={<button type="button" aria-label={label} className={listTool} {...props} />}>{children}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// List: a link by the app's own link, a plain one, or a button when the row
// has nowhere to go but its own handler.
function ListLink({ item, onPicked, onClick: onClickToo, ...props }: { item: Pick<AppShellNavItem, "href" | "onSelect">; onPicked?: () => void } & Omit<React.ComponentProps<"a"> & React.ComponentProps<"button">, "ref" | "type" | "href" | "onSelect" | "onClick" | "onCopy"> & { onClick?: React.MouseEventHandler<HTMLElement>; ref?: React.Ref<never> }) {
  const { link: Link } = React.useContext(RoutingContext)
  const { href, onSelect } = item
  const onClick = (event: React.MouseEvent<HTMLElement>) => {
    onClickToo?.(event)
    if (onSelect) {
      event.preventDefault()
      onSelect()
    }
    onPicked?.()
  }
  if (!href) return <button type="button" onClick={onClick} {...props} />
  return Link && href !== "#" ? <Link href={href} onClick={onClick} {...props} /> : <a href={href} onClick={onClick} {...props} />
}

// The way down to the current page: its section, what it sits in, itself.
function pathToCurrent(items: AppShellNavItem[]): AppShellNavItem[] {
  for (const item of items) {
    const under = item.items ? pathToCurrent(item.items) : []
    if (under.length) return [item, ...under]
    if (item.active) return [item]
  }
  return []
}

function ListRows({ items, level = 0, touch, icons, onPicked }: { items: AppShellNavItem[]; level?: number; touch?: boolean; icons?: boolean; onPicked?: () => void }) {
  return items.map((item) => (
    <li key={item.href ?? item.label}>
      <ListLink
        item={item}
        onPicked={onPicked}
        aria-current={item.active ? "page" : undefined}
        className={cn(appShellListRow, touch ? cn("min-h-11", listLead) : cn("min-h-7 pointer-coarse:min-h-11", listText), listInset[Math.min(level, 2)])}
      >
        {icons && item.icon ? (
          <span className="flex min-w-0 items-center gap-2.5">
            <item.icon className={cn("shrink-0", touch ? "size-5" : "size-4")} />
            <span className="truncate">{item.label}</span>
          </span>
        ) : (
          <span className="truncate">{item.label}</span>
        )}
        {item.badge}
        {item.count !== undefined && <span className="font-mono text-xs/5 font-normal text-muted-foreground">{item.count}</span>}
      </ListLink>
      {item.items && pathToCurrent([item]).length > 0 && (
        <ul>
          <ListRows items={item.items} level={level + 1} touch={touch} icons={icons} onPicked={onPicked} />
        </ul>
      )}
    </li>
  ))
}

// The rows in runs: a new group starts a new run, 20 under the last.
function listRuns(nav: AppShellNavItem[], last: AppShellNavItem[]) {
  const runs: AppShellNavItem[][] = []
  nav.forEach((item, index) => {
    if (index === 0 || item.group !== nav[index - 1].group) runs.push([])
    runs[runs.length - 1].push(item)
  })
  return last.length ? [...runs, last] : runs
}

function ListNav({
  nav,
  last,
  label,
  touch,
  icons,
  onPicked,
  className,
  children,
}: {
  nav: AppShellNavItem[]
  last: AppShellNavItem[]
  label: string
  touch?: boolean
  icons?: boolean
  onPicked?: () => void
  className?: string
  children?: React.ReactNode
}) {
  const box = React.useRef<HTMLElement>(null)
  const current = pathToCurrent([...nav, ...last]).at(-1)
  const at = current?.href ?? current?.label
  // The page on screen is in view in the list.
  React.useEffect(() => {
    const list = box.current
    const row = list?.querySelector<HTMLElement>("[aria-current=page]")
    if (!list || !row) return
    const top = row.offsetTop
    if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - 80) list.scrollTop = top - list.clientHeight / 2
  }, [at])
  return (
    <nav
      ref={box}
      aria-label={label}
      data-slot="app-shell-list-nav"
      className={cn(
        "relative min-h-0 flex-1 overflow-y-auto overscroll-contain [mask-image:linear-gradient(to_top,transparent,black_--spacing(8))] [scrollbar-width:none]",
        className
      )}
    >
      {children}
      {listRuns(nav, last).map((run, index) => (
        <ul key={index} aria-label={run[0].group} className={index ? "mt-5" : undefined}>
          <ListRows items={run} touch={touch} icons={icons} onPicked={onPicked} />
        </ul>
      ))}
    </nav>
  )
}

// List: the account at the list's foot, its name in ink over its detail.
function ListAccount({ row, touch, onPicked }: { row: AppShellFootRow; touch?: boolean; onPicked?: () => void }) {
  const { label, detail, menu, action, face: picture } = row
  const className = cn(
    "flex w-full min-w-0 items-center justify-between gap-3 rounded-md text-left text-xs/4.5 text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground motion-reduce:transition-none",
    touch && "min-h-11",
    listFocus
  )
  const words = (
    <span className="min-w-0">
      <span className="block truncate text-foreground">{label}</span>
      {detail && <span className="block truncate">{detail}</span>}
    </span>
  )
  const face = picture ? (
    <span className="flex min-w-0 items-center gap-2.5">
      {picture}
      {words}
    </span>
  ) : (
    words
  )
  return (
    <div data-slot="app-shell-account" className="flex items-center gap-1">
      {menu ? (
        <DropdownMenu>
          <DropdownMenuTrigger render={<button type="button" />} className={className}>
            {face}
            <ChevronsUpDownIcon className="mr-1.5 size-4 shrink-0 text-quiet-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" sideOffset={12} className="w-56">
            {menu}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <ListLink item={row} onPicked={onPicked} className={className}>
          {face}
        </ListLink>
      )}
      {action && (
        <ListTool label={action.label} onClick={action.onClick}>
          <action.icon />
        </ListTool>
      )}
    </div>
  )
}

const listName = (item: AppShellNavItem) => (item.count ? `${item.label}, ${item.count}` : item.label)

// List: the bar at the sheet's foot: the first four pages as icons, Menu for
// the rest, and the page's action, solid. The page's name is at the sheet's
// top, so the bar shows none: a mouse reads them in a tooltip, a screen
// reader hears them. A dot is something that waits on a page.
const barPages = 4
function ListBar({ nav, navLabel, action, menuOpen, onMenu, className }: { nav: AppShellNavItem[]; navLabel: string; action?: AppShellAction; menuOpen: boolean; onMenu: () => void; className?: string }) {
  const labels = React.useContext(LabelsContext)
  const pages = nav.slice(0, barPages)
  const here = pages.some((item) => pathToCurrent([item]).length > 0)
  const cell = cn(
    "relative flex size-12 max-w-full items-center justify-center rounded-full text-quiet-foreground transition-colors duration-quick ease-even hover:text-foreground aria-[current]:text-foreground motion-reduce:transition-none [&_svg]:size-5.5",
    listFocus
  )
  const tip = (label: string, face: React.ReactElement) => (
    <Tooltip>
      <TooltipTrigger render={face} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
  return (
    <div data-slot="app-shell-dock-row" className={cn("mx-auto flex w-full max-w-md shrink-0 items-center gap-1 px-5 pt-2 @2xl/app-shell:max-w-lg @2xl/app-shell:gap-4 pb-[calc(--spacing(3)+env(safe-area-inset-bottom))]", className)}>
      <nav aria-label={navLabel} data-slot="app-shell-dock" className="-ml-3.25 min-w-0 flex-1">
        <ul className="flex justify-between">
          {pages.map((item) => (
            <li key={item.href ?? item.label} className="min-w-0">
              {tip(
                item.label,
                <ListLink item={item} aria-label={listName(item)} aria-current={pathToCurrent([item]).length > 0 ? "page" : undefined} className={cell}>
                  {item.icon && <item.icon />}
                  {item.count && <span aria-hidden="true" className="absolute top-2.5 left-1/2 ml-2 size-1.5 rounded-full bg-info" />}
                </ListLink>
              )}
            </li>
          ))}
          <li className="min-w-0">
            {tip(
              labels.menu,
              <button type="button" aria-label={labels.menu} aria-haspopup="dialog" aria-expanded={menuOpen} onClick={onMenu} className={cn(cell, !here && "text-foreground")}>
                <MenuIcon />
              </button>
            )}
          </li>
        </ul>
      </nav>
      {action &&
        tip(
          action.label,
          <Button size="icon" aria-label={action.label} onClick={action.onClick} className="ml-1 size-12 shrink-0 rounded-full [&_svg:not([class*='size-'])]:size-5">
            <action.icon />
          </Button>
        )}
    </div>
  )
}

// List: the plain sky, or the app's picture on it. Each width has its own
// crop, so what is bright in a picture stays off the words over it.
function ListSky({ picture, className }: { picture?: AppShellStage["picture"]; className?: string }) {
  const crop = (value = "50% 100% / cover") => value.split("/").map((part) => part.trim())
  const [phone, tablet] = [picture?.crop?.phone, picture?.crop?.tablet].map(crop)
  return (
    <div
      aria-hidden="true"
      data-slot="app-shell-sky"
      style={
        picture &&
        ({
          "--sky-day": `url("${picture.src}")`,
          "--sky-night": `url("${picture.srcDark ?? picture.src}")`,
          "--sky-at": phone[0],
          "--sky-size": phone[1],
          "--sky-at-tablet": tablet[0],
          "--sky-size-tablet": tablet[1],
        } as React.CSSProperties)
      }
      className={cn(
        "absolute inset-0 bg-sky print:hidden",
        picture && "bg-(image:--sky-day) bg-no-repeat dark:bg-(image:--sky-night)",
        picture &&
          "bg-size-(--sky-size) bg-position-(--sky-at) @2xl/app-shell:bg-size-(--sky-size-tablet) @2xl/app-shell:bg-position-(--sky-at-tablet) @2xl/app-shell:[@media(max-height:40rem)]:bg-cover @2xl/app-shell:[@media(max-height:40rem)]:bg-center",
        className
      )}
    />
  )
}

// The stage on a desktop: the same picture and figure as one wide scene that
// opens the page, so what leads on a phone still leads with room around it.
// What is drawn on it runs the scene's whole width.
function StageScene({ picture, children }: { picture?: AppShellStage["picture"]; children: React.ReactNode }) {
  return (
    <div data-slot="app-shell-scene" data-surface="sky" className="relative mb-10 hidden h-(--size-scene) shrink-0 overflow-hidden rounded-sheet text-foreground @7xl/app-shell:flex">
      <ListSky picture={picture} />
      <div className="relative flex w-full flex-col justify-end pb-10 [&_[data-slot=app-shell-figure]>div:last-child]:max-w-none">{children}</div>
    </div>
  )
}

// On the stage: one figure, large, and a line under it. children is the
// drawing that belongs to it.
function AppShellFigure({ value, detail, className, children, ...props }: Omit<React.ComponentProps<"div">, "children"> & { value: React.ReactNode; detail?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div data-slot="app-shell-figure" className={cn("flex w-full flex-col items-center gap-4 text-center @2xl/app-shell:gap-8", className)} {...props}>
      <div className="flex max-w-full flex-col gap-1 px-5">
        <p className="text-stage text-balance wrap-break-word tabular-nums @2xl/app-shell:text-hero">{value}</p>
        {detail && <p className="text-sm text-balance">{detail}</p>}
      </div>
      {children && <div className="w-full max-w-170 px-5 @2xl/app-shell:px-8">{children}</div>}
    </div>
  )
}

// What leads a page with no scene: one line at the display size that says
// what the page has to say, such as "11 students, 2 waiting for a day.",
// children in ink and more in muted after it. The top row names the page, so
// this never repeats its name. A phone has its figure for this, so it shows
// from 1280.
function AppShellLead({ more, className, children, ...props }: React.ComponentProps<"p"> & { more?: React.ReactNode }) {
  return (
    <p data-slot="app-shell-lead" className={cn("hidden pb-6 text-[length:var(--text-display)] leading-(--text-display--line-height) tracking-(--text-display--letter-spacing) text-balance text-foreground @7xl/app-shell:block", className)} {...props}>
      {children}
      {more && <span className="text-muted-foreground"> {more}</span>}
    </p>
  )
}

// Groups that follow each other (days, stages, levels) side by side with
// room, the first a little wider, each under its name and a hairline. On a
// phone and a tablet they are one list, each under a quiet name.
function AppShellColumns({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="app-shell-columns" className={cn("@container/columns min-w-0", className)} {...props}>
      <div className="flex min-w-0 flex-col gap-5 @7xl/app-shell:grid @7xl/app-shell:gap-x-10 @7xl/app-shell:gap-y-8 @2xl/columns:@7xl/app-shell:grid-cols-2 @5xl/columns:@7xl/app-shell:flex @5xl/columns:@7xl/app-shell:flex-row @5xl/columns:@7xl/app-shell:*:flex-4 @5xl/columns:@7xl/app-shell:*:first:flex-5">{children}</div>
    </div>
  )
}

// One of them. quiet leaves its name out on a phone, where the page's own
// title already says it.
function AppShellColumn({ label, quiet, className, children, ...props }: Omit<React.ComponentProps<"section">, "aria-label"> & { label: string; quiet?: boolean }) {
  return (
    <section data-slot="app-shell-column" aria-label={label} className={cn("flex min-w-0 flex-col gap-1", className)} {...props}>
      <p className={cn("text-sm text-muted-foreground @7xl/app-shell:border-b @7xl/app-shell:border-border @7xl/app-shell:pb-3 @7xl/app-shell:text-[length:var(--text-heading)] @7xl/app-shell:leading-(--text-heading--line-height) @7xl/app-shell:text-foreground", quiet && "@max-7xl/app-shell:hidden")}>{label}</p>
      {children}
    </section>
  )
}

// List: a sheet someone pulls. It follows the finger and settles at the
// nearest of its three heights, or the next one on a flick. A tap on the grip
// goes between the middle and the tallest, the arrow keys go one at a time.
type SheetStop = 0 | 1 | 2
const sheetStops = (room: number) => {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
  return [12.75 * rem, Math.max(room - 15.5 * rem, Math.min(room - rem, 24 * rem)), room - rem]
}
function useSheetPull(stop: SheetStop, onStop: (stop: SheetStop) => void) {
  const sheet = React.useRef<HTMLDivElement>(null)
  const pull = React.useRef<{ y: number; from: number; last: number; at: number; speed: number; moved: boolean } | null>(null)
  const justMoved = React.useRef(false)
  const settle = (flick: boolean) => {
    const element = sheet.current
    const now = pull.current
    pull.current = null
    if (!element || !now) return
    element.style.removeProperty("height")
    element.style.removeProperty("transition")
    if (!now.moved || !flick) return
    const stops = sheetStops(element.offsetParent?.clientHeight ?? 0)
    const height = now.from + now.y - now.last
    const next =
      Math.abs(now.speed) > 0.5
        ? stops.findIndex((each) => each > height + 1)
        : stops.reduce((best, each, index) => (Math.abs(each - height) < Math.abs(stops[best] - height) ? index : best), 0)
    onStop((now.speed > 0.5 ? Math.max(0, stops.findLastIndex((each) => each < height - 1)) : next < 0 ? 2 : next) as SheetStop)
  }
  const handlers = {
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      const element = sheet.current
      if (!element || event.button !== 0) return
      if (event.target instanceof Element && event.target.closest("a, button, input, textarea, [role=combobox]") && !event.currentTarget.matches("button")) return
      justMoved.current = false
      pull.current = { y: event.clientY, from: element.offsetHeight, last: event.clientY, at: event.timeStamp, speed: 0, moved: false }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      const element = sheet.current
      const now = pull.current
      if (!element || !now) return
      if (!now.moved && Math.abs(event.clientY - now.y) < 6) return
      now.moved = justMoved.current = true
      now.speed = (event.clientY - now.last) / Math.max(1, event.timeStamp - now.at)
      now.last = event.clientY
      now.at = event.timeStamp
      const [low, , tall] = sheetStops(element.offsetParent?.clientHeight ?? 0)
      element.style.transition = "none"
      element.style.height = `${Math.min(tall, Math.max(low, now.from + now.y - event.clientY))}px`
    },
    onPointerUp: () => settle(true),
    onPointerCancel: () => settle(false),
  }
  const grip = {
    ...handlers,
    onClick: () => {
      if (!justMoved.current) onStop(stop === 2 ? 1 : 2)
      justMoved.current = false
    },
    onKeyDown: (event: React.KeyboardEvent) => {
      const step = event.key === "ArrowUp" ? 1 : event.key === "ArrowDown" ? -1 : 0
      if (!step) return
      event.preventDefault()
      onStop(Math.min(2, Math.max(0, stop + step)) as SheetStop)
    },
  }
  return { sheet, grip, title: handlers }
}

// List: the brand, its logo and its name, or its full mark.
function ListBrand({ brand, iconOnly, onPicked }: { brand: AppShellBrand; iconOnly?: boolean; onPicked?: () => void }) {
  const { link: Link } = React.useContext(RoutingContext)
  const face = brand.mark ? (
    <AppShellFullMark brand={brand} />
  ) : (
    <>
      <BrandMark size="sm" look={brand.square ? "plain" : "tile"} aria-hidden="true" className={iconOnly ? "size-7" : "size-5.5"}>
        {brand.logo}
      </BrandMark>
      <span className={iconOnly ? "sr-only" : undefined}>{brand.name}</span>
    </>
  )
  const className = cn("flex h-6 items-center gap-2 rounded-md font-medium pointer-coarse:h-11", listLead, listFocus)
  const home = !brand.href ? (
    <span data-slot="app-shell-brand" className={className}>{face}</span>
  ) : Link ? (
    <Link href={brand.href} onClick={onPicked} data-slot="app-shell-brand" className={className}>
      {face}
    </Link>
  ) : (
    <a href={brand.href} onClick={onPicked} data-slot="app-shell-brand" className={className}>
      {face}
    </a>
  )
  return brand.menu ? <StripMarkMenu menu={brand.menu}>{home}</StripMarkMenu> : home
}

// List: where the page is, each step a way to its own page.
function ListTrail({ steps, heading }: { steps: AppShellNavItem[]; heading?: boolean }) {
  const Last = heading ? "h1" : "span"
  return (
    <ol className="flex min-w-0 items-center gap-1">
      {steps.map((step, index) => (
        <li key={step.href ?? step.label} className={cn("flex items-center gap-1", index === steps.length - 1 ? "min-w-0" : "shrink-0")}>
          {index > 0 && <ChevronRightIcon className="size-4 shrink-0 text-quiet-foreground" />}
          <ListLink
            item={step}
            aria-current={index === steps.length - 1 ? "page" : undefined}
            className={cn("min-w-0 rounded-md p-1 font-medium text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-[current]:text-foreground motion-reduce:transition-none", listText, listFocus)}
          >
            {index === steps.length - 1 ? <Last className="block truncate px-1">{step.label}</Last> : <span className="block truncate px-1">{step.label}</span>}
          </ListLink>
        </li>
      ))}
    </ol>
  )
}

// List: the menu of the page's views.
function ListViews({ views: { label, value, options, onValueChange } }: { views: AppShellViews }) {
  const current = options.find((each) => each.value === value)?.label
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<button type="button" />}
        aria-label={`${label}: ${current}`}
        data-slot="app-shell-views"
        className={cn("flex min-w-0 items-center gap-1 rounded-md p-1 font-medium text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground data-popup-open:text-foreground pointer-coarse:min-h-11 motion-reduce:transition-none", listText, listFocus)}
      >
        <span className="truncate ps-1">{current}</span>
        <ChevronDownIcon className="size-4 shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
          {options.map((each) => (
            <DropdownMenuRadioItem key={each.value} value={each.value} variant={each.variant} closeOnClick>
              {each.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// List: what the page sits in: its own scroll, or nothing when it scrolls
// the window or lays itself out.
function ListPage({ pageScroll, fill: whole, viewportRef, children }: { pageScroll: boolean; fill: boolean; viewportRef: React.Ref<HTMLDivElement>; children: React.ReactNode }) {
  if (pageScroll) return children
  if (whole)
    return (
      <div ref={viewportRef} data-slot="app-shell-content" data-align="fill" className="flex min-h-0 flex-1 flex-col">
        {children}
      </div>
    )
  return (
    <ScrollProgress className="min-h-0 flex-1" viewportRef={viewportRef}>
      <div className="flex min-h-full flex-col">{children}</div>
    </ScrollProgress>
  )
}

// What is pinned under a page on the stage is as tall and as round as the bar
// it stands in for.
const stageFoot = "shrink-0 [&_[data-slot=button]:not([data-size^=icon])]:min-h-12 [&_[data-slot=button]:not([data-size^=icon])]:rounded-full [&_[data-slot=button]:not([data-size^=icon])]:px-6 [&_[data-slot=button][data-size=icon]]:size-12 [&_[data-slot=button][data-size=icon]]:rounded-full"

// List: a column beside the page (the right panel, the docked aside), with a
// bar of its own level with the page's.
function ListColumn({
  aside: { title, showTitle, control, stepper, foot, children, width },
  titleId,
  headingRef,
  onClose,
  pageScroll,
}: {
  aside: AppShellAside & Pick<AppShellPanel, "showTitle">
  titleId?: string
  headingRef?: React.Ref<HTMLHeadingElement>
  onClose?: () => void
  pageScroll?: boolean
}) {
  const labels = React.useContext(LabelsContext)
  return (
    <div
      data-surface="panel"
      style={{ width: width === "half" ? "50cqw" : (width ?? 360) }}
      className={cn(
        "flex shrink-0 flex-col",
        "border-l border-border bg-background",
        pageScroll ? "sticky top-0 h-dvh" : "h-full"
      )}
    >
      <div className="flex h-14.25 shrink-0 items-center gap-3 border-b border-border pr-5 pl-6">
        <h2 id={titleId} ref={headingRef} tabIndex={-1} className={cn("min-w-0 flex-1 truncate font-medium outline-none", listText)}>
          {showTitle === false ? <span className="sr-only">{title}</span> : title}
        </h2>
        {control}
        {stepper && (
          <Text variant="quiet" mono className="whitespace-nowrap">
            {stepper.label}
          </Text>
        )}
        {(stepper || onClose) && (
          <div className="flex items-center gap-0.5">
            {stepper && (
              <>
                <Button variant="ghost" size="icon" aria-label={stepper.previousLabel} onClick={stepper.onPrevious} disabled={!stepper.onPrevious}>
                  <ChevronUpIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label={stepper.nextLabel} onClick={stepper.onNext} disabled={!stepper.onNext}>
                  <ChevronDownIcon />
                </Button>
              </>
            )}
            {onClose && (
              <ListTool label={fill(labels.closeTitled, { title })} onClick={onClose}>
                <CloseIcon />
              </ListTool>
            )}
          </div>
        )}
      </div>
      <ScrollProgress className="min-h-0 flex-1">
        <div className="px-6 pt-11.25 pb-6">{children}</div>
      </ScrollProgress>
      {foot && <div className="shrink-0 border-t border-border px-6 py-4">{foot}</div>}
    </div>
  )
}

// The mark's menu (brand.menu): a right click or a long press on the mark
// opens it where the pointer is; the mark itself is unchanged.
function StripMarkMenu({ menu, children }: { menu: React.ReactNode; children: React.ReactNode }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger data-slot="app-shell-mark-menu" className="flex [-webkit-touch-callout:none]">
        {children}
      </ContextMenuTrigger>
      <ContextMenuContent>{menu}</ContextMenuContent>
    </ContextMenu>
  )
}

// Cmd+K's key cap as this computer writes it: ⌘K on a Mac (and before the
// page runs), Ctrl K elsewhere.
const noSubscribe = () => () => {}
function useSearchShortcut() {
  return React.useSyncExternalStore(
    noSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "⌘K"
  )
}

// Sidebar look: Search as a field's face the sidebar's width, opening Command.
function SideSearch({ onSearch }: { onSearch: () => void }) {
  const labels = React.useContext(LabelsContext)
  const shortcut = useSearchShortcut()
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onSearch}
      data-slot="app-shell-search"
      className="group/search flex h-7 w-full shrink-0 items-center gap-2 rounded-md border border-border bg-sheet pr-1 pl-2.5 text-sm text-muted-foreground transition-colors duration-quick ease-even outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
    >
      <SearchIcon className="size-4 shrink-0" />
      <span className="min-w-0 flex-1 truncate text-left">{labels.search}</span>
      <Kbd className="bg-transparent text-muted-foreground pointer-coarse:hidden">{shortcut}</Kbd>
    </button>
  )
}

// Sidebar look, from 768: the mark, Search 16 under it and the nav 12 under
// that, the strip's end (a theme switch) at the foot. Folded, one icon wide:
// the mark, Search's icon, the sections' icons and the strip's end.
function SideSidebar({
  rows,
  mark,
  foldedMark,
  onSearch,
  onViewport,
}: {
  rows: StripRows
  mark: React.ReactNode
  foldedMark?: React.ReactNode
  onSearch: () => void
  onViewport: (element: HTMLDivElement | null) => void
}) {
  const labels = React.useContext(LabelsContext)
  const folds = foldedMark !== undefined
  const open = folds ? "group-data-folded/app-shell:hidden" : undefined
  const shut = "hidden group-data-folded/app-shell:flex"
  return (
    <div
      data-slot="app-shell-side"
      className="flex h-full min-h-0 w-69 flex-col gap-4 py-5 pr-4 pl-3 group-data-folded/app-shell:w-13 group-data-folded/app-shell:pr-3"
    >
      <div className={cn("flex h-7 shrink-0 items-center", open)}>{mark}</div>
      {folds && <div className={cn("h-7 w-7 shrink-0 items-center justify-center", shut)}>{foldedMark}</div>}
      <div className="flex min-h-0 flex-1 flex-col gap-3">
        <div className={cn("flex shrink-0", open)}>
          <SideSearch onSearch={onSearch} />
        </div>
        {folds && (
          <div className={cn("shrink-0", shut)}>
            <RailTip label={labels.search}>
              <Button variant="ghost" size="icon" aria-label={labels.search} aria-haspopup="dialog" onClick={onSearch}>
                <SearchIcon />
              </Button>
            </RailTip>
          </div>
        )}
        <div className={cn("min-h-0 flex-1", open)}>
          <StripSidebar {...rows} end={undefined} onViewport={onViewport} />
        </div>
        {folds && (
          <div className="hidden min-h-0 flex-1 group-data-folded/app-shell:block">
            <StripRail {...rows} />
          </div>
        )}
      </div>
      {rows.end && <div className="flex shrink-0 items-center">{rows.end}</div>}
    </div>
  )
}

// The top strip's Search: a field's face, 240 wide, centred on the panel
// (so it moves with the panel's edge as the sidebar folds), opening Command.
function StripSearch({ onSearch }: { onSearch: () => void }) {
  const labels = React.useContext(LabelsContext)
  const shortcut = useSearchShortcut()
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onSearch}
      data-slot="app-shell-search"
      className="group/search flex h-7 w-60 max-w-full items-center gap-2 rounded-md border border-border bg-sheet pr-1 pl-2.5 text-sm text-muted-foreground transition-colors duration-quick ease-even outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
    >
      <SearchIcon className="size-4 shrink-0" />
      <span className="min-w-0 flex-1 truncate text-left">{labels.search}</span>
      <Kbd className="bg-transparent text-quiet-foreground transition-colors duration-quick ease-even group-hover/search:text-muted-foreground motion-reduce:transition-none pointer-coarse:hidden">{shortcut}</Kbd>
    </button>
  )
}

function CrumbLink({ href, onClick, children }: { href: string; onClick: (event: React.MouseEvent) => void; children: React.ReactNode }) {
  const { link: Link } = React.useContext(RoutingContext)
  const className = "underline-offset-4 hover:underline"
  return Link ? (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  )
}

// The breadcrumb: the page's own trail when it passes one (styled as the
// toprow's was: parents in the text colour, the current part quiet, 12
// apart), else the current section, then the current page. A section with
// its own page links to it.
function StripCrumbs({ nav, breadcrumb }: { nav: AppShellNavItem[]; breadcrumb?: React.ReactNode }) {
  const labels = React.useContext(LabelsContext)
  if (breadcrumb) return <div className={"min-w-0 text-sm [&_[data-slot=breadcrumb-list]]:flex-nowrap [&_[data-slot=breadcrumb-list]]:gap-3 [&_[data-slot=breadcrumb-list]]:text-foreground [&_[data-slot=breadcrumb-item]]:min-w-0 [&_[data-slot=breadcrumb-page]]:truncate [&_[data-slot=breadcrumb-page]]:text-muted-foreground"}>{breadcrumb}</div>
  const section = currentSection(nav)
  const page = currentPage(nav)
  if (!section) return null
  return (
    <nav aria-label={labels.breadcrumb} className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1.5 text-sm">
        <li className="min-w-0 truncate text-foreground">
          {page && section.href ? (
            <CrumbLink href={section.href} onClick={pick(section)}>
              {section.label}
            </CrumbLink>
          ) : (
            <span aria-current={page ? undefined : "page"}>{section.label}</span>
          )}
        </li>
        {page && (
          <>
            <li aria-hidden="true" className="text-quiet-foreground">
              /
            </li>
            <li aria-current="page" className="min-w-0 truncate text-muted-foreground">
              {page.label}
            </li>
          </>
        )}
      </ol>
    </nav>
  )
}

// The phone's dock (added): a bar at the foot with the first four nav
// items, each its icon over its name, then Menu, which opens the sidebar
// as a Sheet. Every target is at least 44 square; it clears the bottom
// safe area.
function PhoneDock({ nav, navLabel, onMenu }: { nav: AppShellNavItem[]; navLabel: string; onMenu: () => void }) {
  const labels = React.useContext(LabelsContext)
  const face = "h-14 min-w-0 flex-1 flex-col gap-1 rounded-md px-1 text-xs [&_svg:not([class*='size-'])]:size-5"
  return (
    <nav
      aria-label={navLabel}
      data-slot="app-shell-dock"
      className="flex shrink-0 gap-1 border-t border-border bg-sheet px-1.5 pb-[env(safe-area-inset-bottom)]"
    >
      {nav.slice(0, 4).map((item) => {
        const Icon = item.icon
        return (
          <a
            key={item.label}
            href={item.href ?? "#"}
            aria-current={item.active ? "page" : undefined}
            onClick={pick(item)}
            data-slot="button"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              face,
              item.active ? "font-medium text-foreground" : "font-normal text-muted-foreground"
            )}
          >
            {Icon && <Icon />}
            <span className="max-w-full truncate">{item.label}</span>
          </a>
        )
      })}
      <Button variant="ghost" aria-haspopup="dialog" onClick={onMenu} className={cn(face, "font-normal text-muted-foreground")}>
        <MenuIcon />
        <span className="max-w-full truncate">{labels.menu}</span>
      </Button>
    </nav>
  )
}

// The aside as a Sheet (below 1024): its body scrolls, its foot is pinned
// with the same line above it while the body runs on under it.
function AsideSheetBody({ aside, rises }: { aside: AppShellAside; rises?: boolean }) {
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  const foot = useRunsOn(aside.foot ? viewport : null)
  return (
    <>
      <ScrollProgress className="min-h-0 flex-1" viewportRef={setViewport}>
        <div className={cn("p-4", rises && "px-5 pt-1", tickGutter)}>{aside.children}</div>
      </ScrollProgress>
      {aside.foot && (
        <div className={cn("relative shrink-0 p-4", rises && "px-5")}>
          <FootRule {...foot} />
          {aside.foot}
        </div>
      )}
    </>
  )
}

// Tab and Shift Tab go round inside a box (the takeover) until it closes.
function trapTab(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key !== "Tab") return
  const box = event.currentTarget
  const stops = [
    ...box.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ),
  ].filter((element) => !element.closest("[inert]") && element.getClientRects().length > 0)
  if (!stops.length) return
  const first = stops[0]
  const last = stops[stops.length - 1]
  const active = document.activeElement
  if (event.shiftKey && (active === first || active === box)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

// What a button says, read from what it was given.
function words(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(words).join("")
  return React.isValidElement<{ children?: React.ReactNode }>(node) ? words(node.props.children) : ""
}

// The bar's tools without the one a phone's own action already is, so it is
// not there twice, whatever its look. The rest stay.
function withoutAction(tools: React.ReactNode, label: string): React.ReactNode {
  return React.Children.map(tools, (tool) => {
    if (!React.isValidElement<{ children?: React.ReactNode }>(tool)) return tool
    if (tool.type === React.Fragment) return withoutAction(tool.props.children, label)
    return words(tool).trim() === label ? null : tool
  })
}

// The shell's own width, measured before paint and kept in step; null on
// the server and until the first measure, so the server and the first
// client render agree.
// room is that width counted the way the styles count it: their widths are in
// rem, so with larger browser text they come later (at 20px text, 1280 is
// 1600). Every choice that has a style beside it reads room, or a window
// between the two would hide both forms and lose the whole frame.
// ofWindow: the window's, for a shell the page scrolls with. Window styles
// follow the browser's own text size, a box's follow the page's.
function useOwnWidth(ref: React.RefObject<HTMLElement | null>, ofWindow: boolean) {
  const [size, setSize] = React.useState<{ width: number; room: number } | null>(null)
  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    // One rem, as a box: it tells when the text size changes, not only what it is.
    const rem = document.createElement("span")
    rem.setAttribute("aria-hidden", "true")
    rem.style.cssText = `position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;height:0;width:1em;font-size:${ofWindow ? "initial" : "1rem"}`
    document.body.append(rem)
    // Layout width (offsetWidth, the border box): a frame scaled with CSS
    // zoom keeps the width it lays out at.
    const measure = () => {
      const width = ofWindow ? window.innerWidth : element.offsetWidth
      const room = (width * 16) / (parseFloat(getComputedStyle(rem).width) || 16)
      setSize((last) => (last?.width === width && last.room === room ? last : { width, room }))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    observer.observe(rem)
    return () => {
      observer.disconnect()
      rem.remove()
    }
  }, [ref, ofWindow])
  return size
}

function AppShell({
  id = "app-shell",
  look = "strip",
  brand,
  nav,
  navLabel = "Main",
  settings,
  foot,
  header,
  contentAlign: contentAlignSet,
  list: listOptions = {},
  views,
  scroll = "inside",
  trail,
  aside,
  panel,
  takeover,
  phoneLayout,
  stage,
  asideOpen,
  onAsideOpenChange,
  asideSheetOpen: asideSheetOpenOuter,
  floating,
  onAsideSheetOpenChange,
  footer,
  scrollRef,
  foldable = true,
  navScroll = "list",
  foldBelow,
  gutter = "compact",
  stripEnd,
  stripActions,
  breadcrumb,
  linkComponent,
  onNavigate,
  onSearch: onSearchProp,
  labels: labelsSet,
  mainAs: Main = "main",
  className,
  children,
}: {
  // Keeps the right panel's width between visits.
  id?: string
  // strip, the default: the top strip over the sidebar and the panel.
  // Added: sidebar, no top strip. The mark, Search (a field's face, the
  // sidebar's width) and the nav sit in the sidebar, the strip's end (a
  // theme switch) at its foot; the panel stands 4 from the window's edges
  // with a 16 corner, and its top row starts with a tab: the fold button
  // and the breadcrumb. A phone is the same in both looks.
  // Added: list, names down the left behind one thin rule, a bar along the
  // top with where you are and the page's tools, and the page beside them.
  look?: "strip" | "sidebar" | "list"
  /** Added. List: its width, and what stands over, under or in place of its rows. */
  list?: AppShellList
  // List: the views of the page, in a menu after its name.
  views?: AppShellViews
  /** Added. List: "inside" (default) scrolls the page in the shell, which fills its parent; "page" scrolls the window, the list and the bar staying in view. */
  scroll?: "inside" | "page"
  /** Added. List: the steps to the page in the bar, in place of the ones read from the nav; the last is the page. */
  trail?: AppShellNavItem[]
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel?: string
  // Strip: the row pinned at the sidebar's foot.
  settings?: AppShellNavItem
  // Strip: rows at the sidebar's foot, in place of settings (a theme switch, then the account).
  foot?: AppShellFootRow[]
  // A Page Header, above the page.
  header?: React.ReactNode
  // Strip: "center" (the default) centres short content under the top row
  // (forms, messages); "top" starts it right under the row (a table, a list).
  // Added: "fill" gives the page the whole panel, edge to edge, with no
  // padding and no scroll of the shell's own, for a page that lays itself
  // out and scrolls itself (a Paged Reader).
  // List starts it at the top unless set.
  contentAlign?: "center" | "top" | "fill"
  // Strip: a panel docked beside the content.
  aside?: AppShellAside
  panel?: AppShellPanel
  takeover?: AppShellTakeover
  // The phone layout (below 768): the menu button unless set, or the dock.
  phoneLayout?: AppShellPhoneLayout
  /** Added. List with icons: the picture the app stands on and what is on it. With it the frame is a sheet or panels over the picture at every width; without it that is so under 1024, on the theme's plain sky. */
  stage?: AppShellStage
  // Added: the width below which the sidebar starts folded until the person
  // folds or opens it. Unless set, it folds when the content would be left
  // under 1000 of room (the aside counted).
  foldBelow?: number
  // Added: the panel's padding. "compact", the default, is 24
  // up to a 1680 window and 40 from there; "default" is 40 from 768 (its
  // name kept so apps that set it keep working). "fluid" is 5% of the
  // window from 768, never under 24 or over 96 (96 at 1920, 72 at 1440).
  // A phone is 16 whichever is set.
  gutter?: "default" | "compact" | "fluid"
  // Strip: whether a closable aside shows; open unless set.
  asideOpen?: boolean
  onAsideOpenChange?: (open: boolean) => void
  // Below 1024: whether the aside's Sheet is open, so a row can open it
  // (a document beside its record). Open only from its button unless set.
  asideSheetOpen?: boolean
  // Strip: something that floats over the foot of the content, outside its
  // scroll (an Action Bar for unsaved changes); it sits 12 above the edge.
  floating?: React.ReactNode
  onAsideSheetOpenChange?: (open: boolean) => void
  // Added. Pinned at the foot of the main panel (the next step), a line
  // above it while the content runs on under it.
  footer?: React.ReactNode
  // Added. The main panel's scroll area, for a page that scrolls itself.
  scrollRef?: React.Ref<HTMLDivElement>
  // Added. Strip: the sidebar folds to icons from a toggle at the start of
  // the top row and Cmd+B, kept per shell id and folded on the first paint.
  foldable?: boolean
  /** Added. Sidebar: how a long nav scrolls. "list" (default) scrolls the whole tree as one list; "section" keeps every section's row in place and scrolls the open section's pages between them. */
  navScroll?: "list" | "section"
  /** The app's own link for the nav's rows (Next's Link), so a row goes there without a full load. */
  linkComponent?: AppShellLink
  /** The app's own way to go to an address (the router's push), for Search. */
  onNavigate?: (href: string) => void
  /** Added. Strip: the app's own command palette. Search and Cmd+K call it in place of the built-in Go to list. */
  onSearch?: () => void
  /** Strip: the top strip's end, after Search (a theme switch). On a phone it sits over the menu's foot. */
  stripEnd?: React.ReactNode
  /** Added. Strip: the page's own actions in the top strip, just before its end (a reader's Options and its grid button). On a phone they stay in the strip, before Search. */
  stripActions?: React.ReactNode
  /** Strip: the page's trail in the top strip, in place of the one drawn from the nav (a Breadcrumb: Breadcrumb Section for each level, then the page or its Breadcrumb Switcher). The panel never repeats it. On a phone only the last part shows. */
  breadcrumb?: React.ReactNode
  // Added. Every string the shell shows or reads out, in English unless set.
  labels?: Partial<AppShellLabels>
  // Added. The element of the main area: "main" unless set; "section" for a
  // shell shown inside a page that has its own main (a docs preview).
  mainAs?: "main" | "section"
  className?: string
  children: React.ReactNode
}) {
  const labels = React.useMemo(() => ({ ...appShellLabels, ...labelsSet }), [labelsSet])
  const routing = React.useMemo(() => ({ link: linkComponent, navigate: onNavigate }), [linkComponent, onNavigate])
  // The main scroll area: the shell's own (the foot's line) and the page's.
  const [mainViewport, setMainViewport] = React.useState<HTMLDivElement | null>(null)
  const setMainRefs = useMergedRefs(setMainViewport, scrollRef)
  const footerRule = useRunsOn(footer ? mainViewport : null)
  const list = look === "list"
  const pageScroll = list && scroll === "page"
  const contentAlign = contentAlignSet ?? (list ? "top" : "center")
  // List folds only when asked: its names are all there is to it.
  const foldedBelow = foldBelow ?? (list ? 0 : undefined)
  // Under this the shell is a phone's: a list and a page need the room.
  // List in an app stands on its stage there, or at every width.
  const staged = list && !pageScroll && phoneLayout?.layout !== "menu" && Boolean(listOptions.icons) && nav.length > 0 && nav.every((item) => item.icon)
  const phoneBelow = staged ? 1280 : pageScroll ? 1024 : list ? 896 : 768
  const mainId = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const panelHeading = React.useRef<HTMLHeadingElement>(null)
  const takeoverRef = React.useRef<HTMLDivElement>(null)
  // What had focus when the panel or the takeover opened, to go back to.
  const panelOpener = React.useRef<HTMLElement | null>(null)
  const takeoverOpener = React.useRef<HTMLElement | null>(null)
  // The phone layout follows the shell's own width, not the window's: in a
  // real app the shell fills the window, so the two agree; in a narrower
  // frame (a preview at phone width) the shell still lays out as a phone.
  const size = useOwnWidth(root, pageScroll)
  const width = size?.width ?? null
  const room = size?.room ?? null
  const narrow = room !== null && room < phoneBelow
  // Below 1024 Strip's aside leaves the row and opens as a Sheet.
  const asideNarrow = room !== null && room < 1024
  // Until the first measure (the server's page and the first paint) the
  // width is not known, so each part that differs by width is drawn in both
  // forms and the shell's own container queries show the right one: a phone
  // paints its phone layout first, and the measure only drops the hidden
  // form, so nothing moves.
  const unmeasured = width === null
  const mayBeNarrow = unmeasured || narrow
  const mayBeAsideNarrow = unmeasured || asideNarrow
  const dockLayout = phoneLayout?.layout === "dock"
  const asideTitleId = React.useId()
  // The panels' own ids, unique on the page: two shells never share one.
  const panelIds = React.useId()
  // Below 1024: the Sheet's own open state.
  const [asideSheetOpenInner, setAsideSheetOpenInner] = React.useState(false)
  const asideSheetOpen = asideSheetOpenOuter ?? asideSheetOpenInner
  const setAsideSheetOpen = React.useCallback(
    (open: boolean) => {
      if (asideSheetOpenOuter === undefined) setAsideSheetOpenInner(open)
      onAsideSheetOpenChange?.(open)
    },
    [asideSheetOpenOuter, onAsideSheetOpenChange]
  )
  // From 1024: a closable aside shows unless closed.
  const [asideShownInner, setAsideShownInner] = React.useState(true)
  const asideShown = !aside?.closable || (asideOpen ?? asideShownInner)
  const setAsideShown = React.useCallback(
    (open: boolean) => {
      if (asideOpen === undefined) setAsideShownInner(open)
      onAsideOpenChange?.(open)
    },
    [asideOpen, onAsideOpenChange]
  )
  const asideElement = React.useRef<HTMLElement>(null)
  const asideToggleRef = React.useRef<HTMLButtonElement>(null)
  const asidePanel = React.useRef<PanelImperativeHandle | null>(null)
  const asideHalf = aside?.width === "half"
  const asideDefault: AppShellAsideWidth = aside?.width === "half" ? 360 : (aside?.width ?? 360)
  const [searching, setSearching] = React.useState(false)
  // Strip's fold: the DOM attribute (set before paint by the script) draws
  // it; the stored value names the toggle once hydrated.
  const canFold = foldable
  const compact = gutter === "compact"
  const fluid = gutter === "fluid"
  const side = look === "sidebar"
  const storedFold = React.useSyncExternalStore(subscribeFold, () => (canFold ? readFold(id) : null), () => null)
  // The docked aside's room in the fold's sum, while it shows from 1024.
  const asideRoom =
    aside && asideShown && width !== null && !asideNarrow
      ? asideHalf
        ? (width - foldChrome) / 2
        : (readAsideWidth(id) ?? asideDefault)
      : 0
  const crowded =
    width !== null && (foldedBelow === undefined ? width - foldChrome - asideRoom < foldRoom : width < foldedBelow)
  const folded = canFold && (storedFold === "1" || (storedFold === null && crowded))
  React.useLayoutEffect(() => {
    if (canFold && width !== null) root.current?.toggleAttribute("data-folded", folded)
  }, [canFold, folded, width])
  const toggleFold = React.useCallback(() => {
    const element = root.current
    if (!element) return
    const next = !element.hasAttribute("data-folded")
    element.toggleAttribute("data-folded", next)
    try {
      window.localStorage.setItem(foldKey(id), next ? "1" : "0")
    } catch {}
    window.dispatchEvent(new Event(foldEvent))
  }, [id])
  // Cmd+B (Ctrl+B) folds this shell: when focus is in it, or when nothing
  // has focus and it is the only shell on the page that folds.
  React.useEffect(() => {
    if (!canFold) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return
      const element = root.current
      if (event.shiftKey || event.altKey || !element || narrow) return
      const active = document.activeElement
      const mine = active?.closest('[data-slot="app-shell"]') === element
      const alone = (!active || active === document.body) && document.querySelectorAll("[data-app-shell-foldable]").length === 1
      if (!mine && !alone) return
      event.preventDefault()
      toggleFold()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [canFold, toggleFold, narrow])
  // Cmd+K (Ctrl+K) opens Strip's Search: when focus is in this shell, or
  // when nothing has focus and it is the only Strip shell on the page.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      const element = root.current
      const active = document.activeElement
      const mine = element !== null && active?.closest('[data-slot="app-shell"]') === element
      const alone = (!active || active === document.body) && document.querySelectorAll('[data-slot="app-shell"][data-look]').length === 1
      if (!mine && !alone) return
      event.preventDefault()
      if (onSearchProp) onSearchProp()
      else setSearching(true)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onSearchProp])
  // The right panel fills the screen with Back: on a phone, and in List until
  // there is room for it beside the page.
  const panelFull = list ? asideNarrow || (narrow && !staged) : narrow
  // A new page or record brings the sheet back to the middle.
  const [stopAt, setStopAt] = React.useState<{ on: string; stop: SheetStop }>({ on: "", stop: 1 })
  const pageOn = `${(trail ?? pathToCurrent([...nav, ...(settings ? [settings] : []), ...(foot ?? [])])).at(-1)?.label} ${Boolean(panel?.open)}`
  const sheetStop: SheetStop = stopAt.on === pageOn ? stopAt.stop : 1
  const { sheet, grip, title: titlePull } = useSheetPull(sheetStop, (stop) => setStopAt({ on: pageOn, stop }))
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [sidebarViewport, setSidebarViewport] = React.useState<HTMLDivElement | null>(null)
  // Strip: the content under the pinned top row has scrolled, so a rule shows under the row.
  const [scrolled, setScrolled] = React.useState(false)
  const phoneBack = React.useRef<HTMLButtonElement>(null)
  const panelOpen = Boolean(panel?.open)
  const takeoverOpen = Boolean(takeover?.open)
  const panelWidth = readPanelWidth(id)
  // The takeover stays on screen while it fades out (100, even curve).
  const [takeoverWasOpen, setTakeoverWasOpen] = React.useState(takeoverOpen)
  const [takeoverLeaving, setTakeoverLeaving] = React.useState(false)
  if (takeoverWasOpen !== takeoverOpen) {
    setTakeoverWasOpen(takeoverOpen)
    setTakeoverLeaving(!takeoverOpen)
  }

  // Opening: note the opener and move focus in. Closing: give it back.
  React.useLayoutEffect(() => {
    if (panelOpen) {
      panelOpener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      if (panelFull) phoneBack.current?.focus({ preventScroll: true })
      else panelHeading.current?.focus({ preventScroll: true })
    } else if (panelOpener.current) {
      if (panelOpener.current.isConnected) panelOpener.current.focus({ preventScroll: true })
      panelOpener.current = null
    }
    // Only on opening and closing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panelOpen])

  React.useLayoutEffect(() => {
    if (takeoverOpen) {
      takeoverOpener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      takeoverRef.current?.focus({ preventScroll: true })
    } else if (takeoverOpener.current) {
      if (takeoverOpener.current.isConnected) takeoverOpener.current.focus({ preventScroll: true })
      takeoverOpener.current = null
    }
  }, [takeoverOpen])

  // Esc inside the shell: the takeover first, then the right panel. A DOM
  // listener, so Esc in a popup (portalled outside the shell) never reaches it.
  const closeTakeover = takeover?.onOpenChange
  const closePanel = panel?.onOpenChange
  const asideClosable = Boolean(aside?.closable) && !asideNarrow
  React.useEffect(() => {
    const element = root.current
    if (!element) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      if (takeoverOpen) {
        event.preventDefault()
        closeTakeover?.(false)
      } else if (panelOpen) {
        event.preventDefault()
        closePanel?.(false)
      } else if (asideClosable && asideShown && event.target instanceof Node && asideElement.current?.contains(event.target)) {
        event.preventDefault()
        setAsideShown(false)
      }
    }
    element.addEventListener("keydown", onKeyDown)
    return () => element.removeEventListener("keydown", onKeyDown)
  }, [takeoverOpen, panelOpen, narrow, panelFull, closeTakeover, closePanel, asideClosable, asideShown, setAsideShown])

  // Closing the aside: focus left with it goes to the top row's toggle.
  const asideWasShown = React.useRef(asideShown)
  React.useLayoutEffect(() => {
    if (asideWasShown.current && !asideShown) {
      const active = document.activeElement
      if (!active || active === document.body || !active.isConnected) asideToggleRef.current?.focus({ preventScroll: true })
    }
    asideWasShown.current = asideShown
  }, [asideShown])

  // The aside's width: one set by hand for this shell, else the content's own.
  const asideDocked = Boolean(aside) && !asideNarrow && asideShown
  // A panel added again (shown after Close) starts at it; one already in
  // place moves to it when the content changes. Not before hydration, so the
  // first paint matches the server's.
  const hydrated = React.useSyncExternalStore(noStore, () => true, () => false)
  const asideStart = asideHalf ? "50" : hydrated ? (readAsideWidth(id) ?? asideDefault) : asideDefault
  React.useEffect(() => {
    if (!asideDocked) return
    try {
      asidePanel.current?.resize(asideHalf ? "50" : (readAsideWidth(id) ?? asideDefault))
    } catch {
      // Not registered with its group yet: it started at that width anyway.
    }
  }, [asideDocked, id, asideDefault, asideHalf])

  // The edge: lets go on the nearest of the four widths, double click goes
  // back to the content's width, arrow keys step between the four. A window
  // listener in capture runs before Resizable's own (8 a press, no snap).
  React.useEffect(() => {
    if (!asideDocked) return
    const edge = root.current?.querySelector<HTMLElement>("[data-aside-edge]")
    const panelApi = asidePanel.current
    if (!edge || !panelApi) return
    // Half: free to drag (Resizable's own keys), double click back to half.
    if (asideHalf) {
      const onHalf = () => panelApi.resize("50")
      edge.addEventListener("dblclick", onHalf)
      return () => edge.removeEventListener("dblclick", onHalf)
    }
    const set = (width: AppShellAsideWidth | null) => {
      keepAsideWidth(id, width)
      panelApi.resize(width ?? asideDefault)
    }
    // A press within the edge's hit area (wider than its line) starts
    // Resizable's drag, which marks the edge first.
    let dragging = false
    const onPointerDown = () => {
      dragging = edge.hasAttribute("data-dragging")
    }
    const onPointerUp = () => {
      if (!dragging) return
      dragging = false
      set(nearestAsideWidth(panelApi.getSize().inPixels))
    }
    const onDoubleClick = () => set(null)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target !== edge || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return
      event.preventDefault()
      event.stopImmediatePropagation()
      const at = asideWidths.indexOf(nearestAsideWidth(panelApi.getSize().inPixels))
      // The edge is the aside's start: left makes it wider.
      const next = asideWidths[Math.min(asideWidths.length - 1, Math.max(0, at + (event.key === "ArrowLeft" ? 1 : -1)))]
      set(next)
    }
    window.addEventListener("pointerdown", onPointerDown, true)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerUp)
    edge.addEventListener("dblclick", onDoubleClick)
    window.addEventListener("keydown", onKeyDown, true)
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
      edge.removeEventListener("dblclick", onDoubleClick)
      window.removeEventListener("keydown", onKeyDown, true)
    }
  }, [asideDocked, id, asideDefault, asideHalf])

  // The foot under the main panel's scroll area, both looks.
  const footerBlock = footer && (
    <div
      data-slot="app-shell-footer"
      className={cn(
        "relative shrink-0 pt-3",
        "px-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]",
        fluid
          ? "@3xl/app-shell:px-(--gutter-fluid) @3xl/app-shell:pb-(--gutter-fluid)"
          : compact
            ? "@3xl/app-shell:px-6 @3xl/app-shell:pb-6 @wide/app-shell:px-10 @wide/app-shell:pb-10"
            : "@3xl/app-shell:px-10 @3xl/app-shell:pb-10",
        dockLayout && "pb-3"
      )}
    >
      <FootRule {...footerRule} />
      {footer}
    </div>
  )

  const panelBody = panel && (
    <>
      <PanelHead
        title={panel.title}
        description={panel.description}
        onClose={() => panel.onOpenChange(false)}
        headingRef={panelHeading}
      />
      <ScrollProgress className="min-h-0 flex-1">
        <div className="p-5">{panel.children}</div>
      </ScrollProgress>
    </>
  )

  const skipLink = (
      <a
          href={`#${mainId}`}
          onClick={(event) => {
            event.preventDefault()
            document.getElementById(mainId)?.focus()
          }}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "pointer-events-none absolute top-2 left-2 z-40 opacity-0 transition-opacity duration-quick ease-drum focus-visible:pointer-events-auto focus-visible:opacity-100"
          )}
        >
          {labels.skipToMain}
        </a>
  )

  const overlays = (
    <>
      {panel && panelFull && panelOpen && !staged && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={panel.title}
          data-slot="app-shell-phone-panel"
          className={cn("inset-0 flex flex-col bg-background animate-in fade-in-0 duration-quick ease-drum", pageScroll ? "fixed z-50" : "absolute z-20")}
        >
          <PhoneScreenBar onBack={() => panel.onOpenChange(false)} backLabel={fill(labels.backFrom, { title: panel.title })} backRef={phoneBack}>
            <div className="flex min-w-0 flex-1 flex-col pl-1">
              <h2 className="truncate text-sm font-medium">{panel.title}</h2>
              {panel.description && <p className="truncate text-xs text-muted-foreground">{panel.description}</p>}
            </div>
          </PhoneScreenBar>
          <ScrollProgress className="min-h-0 flex-1">
            <div className="p-5 pb-[calc(--spacing(5)+env(safe-area-inset-bottom))]">{panel.children}</div>
          </ScrollProgress>
        </div>
      )}

      {takeover && staged && (takeoverOpen || takeoverLeaving) && (
        <div
          inert={!takeoverOpen}
          data-leaving={takeoverOpen ? undefined : ""}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !takeoverOpen) setTakeoverLeaving(false)
          }}
          onClick={(event) => event.target === event.currentTarget && takeover.onOpenChange(false)}
          className="absolute inset-0 z-30 flex flex-col items-center justify-end bg-scrim pt-12 animate-in fade-in-0 duration-quick ease-drum data-leaving:animate-out data-leaving:fade-out-0 data-leaving:duration-overlay data-leaving:ease-even @2xl/app-shell:justify-center @2xl/app-shell:p-8"
        >
          <div
            ref={takeoverRef}
            role="dialog"
            aria-modal="true"
            aria-label={takeover.title}
            tabIndex={-1}
            data-slot="app-shell-takeover"
            data-surface="overlay"
            onKeyDown={trapTab}
            className="flex max-h-full min-h-0 w-full flex-col rounded-t-sheet bg-popover outline-none shadow-sheet animate-in slide-in-from-bottom-8 duration-move ease-drum motion-reduce:animate-none @2xl/app-shell:max-w-lg @2xl/app-shell:rounded-sheet"
          >
            <div className="flex min-h-16 shrink-0 items-center gap-3 pt-2 pr-3 pl-5">
              <h2 className="min-w-0 flex-1 text-heading font-medium wrap-break-word">{takeover.title}</h2>
              <button type="button" aria-label={fill(labels.closeTitled, { title: takeover.title })} className={listTouchTool} onClick={() => takeover.onOpenChange(false)}>
                <CloseIcon />
              </button>
            </div>
            <ScrollProgress className="min-h-0 flex-1">
              <div className="flex w-full flex-col gap-6 px-5 pt-2 pb-5">{takeover.children}</div>
            </ScrollProgress>
            {takeover.actions && (
              <div className={cn("flex items-center gap-2 px-5 pt-2 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))] [&>[data-slot=button]:last-child]:flex-1", stageFoot)}>{takeover.actions}</div>
            )}
          </div>
        </div>
      )}
      {takeover && !staged && (takeoverOpen || takeoverLeaving) && (
        <div
          ref={takeoverRef}
          role="dialog"
          aria-modal="true"
          aria-label={takeover.title}
          tabIndex={-1}
          inert={!takeoverOpen}
          data-slot="app-shell-takeover"
          onKeyDown={trapTab}
          data-leaving={takeoverOpen ? undefined : ""}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !takeoverOpen) setTakeoverLeaving(false)
          }}
          className={cn(pageScroll ? "fixed z-50" : "absolute z-30", "inset-0 flex flex-col bg-background outline-none animate-in fade-in-0 duration-quick ease-drum data-leaving:animate-out data-leaving:fade-out-0 data-leaving:duration-overlay data-leaving:ease-even")}
        >
          {narrow ? (
            <PhoneScreenBar onBack={() => takeover.onOpenChange(false)} backLabel={fill(labels.backFrom, { title: takeover.title })}>
              <h2 className="min-w-0 flex-1 truncate pl-1 text-sm font-medium">{takeover.title}</h2>
              {takeover.actions && <div className="flex items-center gap-2 pr-1.5">{takeover.actions}</div>}
            </PhoneScreenBar>
          ) : (
            <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
              <Button variant="ghost" size="icon-sm" aria-label={fill(labels.closeTitled, { title: takeover.title })} onClick={() => takeover.onOpenChange(false)}>
                <XIcon />
              </Button>
              <Separator orientation="vertical" className="my-auto h-4" />
              <h2 className="truncate pl-1 text-sm font-medium">{takeover.title}</h2>
              {takeover.actions && <div className="ml-auto flex items-center gap-2">{takeover.actions}</div>}
            </div>
          )}
          <ScrollProgress className="min-h-0 flex-1">
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6 @3xl/app-shell:p-10">{takeover.children}</div>
          </ScrollProgress>
        </div>
      )}
    </>
  )

  const rows = { brand, nav, navLabel, settings, foot, end: stripEnd, navScroll }
  // Every row a page can be on, for the breadcrumb: the nav, Settings, the foot.
  const allRows = [...nav, ...(settings ? [settings] : []), ...(foot ?? [])]
  const onSearch = onSearchProp ?? (() => setSearching(true))
  // The aside sits in the row from 1024; narrower, an icon button opens it as a Sheet.
  const docked = Boolean(aside) && !asideNarrow
  const asideButton = aside && mayBeAsideNarrow && (
    <Button
      variant="ghost"
      size="icon"
      className="@5xl/app-shell:hidden"
      aria-label={fill(labels.openPanel, { title: aside.title })}
      onClick={() => setAsideSheetOpen(true)}
    >
      <SideSheetIcon />
    </Button>
  )
  // From 1024, a closable aside's toggle at the end of the top row.
  const asideToggle = docked && aside?.closable && (
    <Button
      ref={asideToggleRef}
      variant="ghost"
      size="icon"
      aria-label={asideShown ? labels.hidePanel : labels.showPanel}
      aria-expanded={asideShown}
      onClick={() => setAsideShown(!asideShown)}
      className="@max-5xl/app-shell:hidden"
    >
      <SideSheetIcon />
    </Button>
  )
  // Sidebar: the tab at the start of the panel's top row, from 768: the
  // fold button and the breadcrumb as plain text, no fill or edge, 28 tall.
  // With no trail and no fold button the tab is left out, not drawn empty.
  const sideTab = side && !narrow && (canFold || Boolean(breadcrumb) || Boolean(currentSection(allRows))) && (
    <div
      data-slot="app-shell-tab"
      className={cn("flex h-7 min-w-0 shrink items-center gap-2 @max-3xl/app-shell:hidden", canFold && "-ml-1")}
    >
      {canFold && (
        // Above the tab, so it never covers the breadcrumb.
        <RailTip side="top" label={folded ? labels.unfoldSidebar : labels.foldSidebar}>
          <Button variant="ghost" size="icon" aria-label={folded ? labels.unfoldSidebar : labels.foldSidebar} onClick={toggleFold} className="size-6 shrink-0">
            <PanelLeftIcon />
          </Button>
        </RailTip>
      )}
      <StripCrumbs nav={allRows} breadcrumb={breadcrumb} />
    </div>
  )
  const main = (
    <Main
      id={mainId}
      tabIndex={-1}
      className={cn("flex flex-1 flex-col outline-none", docked ? "h-full min-w-0" : "min-h-0")}
    >
      {(header || asideButton || asideToggle || sideTab) && (
        <div
          data-slot="app-shell-top"
          data-scrolled={scrolled || undefined}
          className={cn(
            "shrink-0 border-b border-transparent px-4 pt-4 pb-2.75 transition-colors duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none @3xl/app-shell:pb-3.75",
            fluid
              ? "@3xl/app-shell:px-(--gutter-fluid) @3xl/app-shell:pt-(--gutter-fluid)"
              : compact
                ? "@3xl/app-shell:px-6 @3xl/app-shell:pt-6 @wide/app-shell:px-10 @wide/app-shell:pt-10"
                : "@3xl/app-shell:px-10 @3xl/app-shell:pt-10",
            // Before the measure: a row that holds only the aside's toggle stays out where it has none.
            !header && aside && !aside.closable && "@5xl/app-shell:hidden",
            // Sidebar: a row that holds only the tab stays out on a phone.
            !header && !asideButton && !asideToggle && "@max-3xl/app-shell:hidden"
          )}
        >
          {sideTab ? (
            <div className="flex items-center gap-3">
              {sideTab}
              <div className="min-w-0 flex-1">{header}</div>
              {asideButton}
              {asideToggle}
            </div>
          ) : asideButton || asideToggle ? (
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">{header}</div>
              {asideButton}
              {asideToggle}
            </div>
          ) : (
            header
          )}
        </div>
      )}
      {contentAlign === "fill" ? (
        <div ref={setMainRefs} data-slot="app-shell-content" data-align="fill" className="flex min-h-0 flex-1 flex-col">
          {children}
        </div>
      ) : (
      <ScrollProgress
        className="min-h-0 flex-1"
        viewportRef={setMainRefs}
        onScrollCapture={(event) => {
          const target = event.target
          if (target instanceof HTMLElement && target.dataset.slot === "scroll-progress-viewport")
            setScrolled(target.scrollTop > 0)
        }}
      >
        <div
          className={cn(
            "flex min-h-full flex-col px-4",
            fluid ? "@3xl/app-shell:px-(--gutter-fluid)" : compact ? "@3xl/app-shell:px-6 @wide/app-shell:px-10" : "@3xl/app-shell:px-10",
            footer ? "pb-3 @3xl/app-shell:pb-6" : dockLayout ? "pb-4" : "pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]",
            !footer && (fluid ? "@3xl/app-shell:pb-(--gutter-fluid)" : compact ? "@3xl/app-shell:pb-6 @wide/app-shell:pb-10" : "@3xl/app-shell:pb-10"),
            header || asideButton || asideToggle || sideTab
              ? "pt-3 @3xl/app-shell:pt-6"
              : cn("pt-4", fluid ? "@3xl/app-shell:pt-(--gutter-fluid)" : compact ? "@3xl/app-shell:pt-6 @wide/app-shell:pt-10" : "@3xl/app-shell:pt-10")
          )}
        >
          <div
            data-slot="app-shell-content"
            data-align={contentAlign}
            className={cn("flex w-full min-w-0 flex-col gap-2.5", contentAlign === "center" && "@3xl/app-shell:my-auto")}
          >
            {children}
          </div>
        </div>
      </ScrollProgress>
      )}
      {floating && (
        // Over the content's foot, outside its scroll and its edge fade.
        <div data-slot="app-shell-floating" className="relative z-10 h-0 shrink-0">
          {floating}
        </div>
      )}
      {footerBlock}
    </Main>
  )
  const go = (item: AppShellNavItem) => {
    setSearching(false)
    goTo(item, onNavigate)
  }
  // The sidebar's width, folded or open, on both the strip's first column
  // and the sidebar under it, so the two move as one.
  const column = cn(
    "shrink-0 transition-[width] duration-move ease-even motion-reduce:transition-none",
    canFold ? "w-56 group-data-folded/app-shell:w-7" : "w-56"
  )
  // The mark stands on one spot, open or folded: a 28 square at the
  // sidebar's left edge (a wider full mark runs on from there), so folding
  // swaps nothing under it.
  const markFace = (compact: boolean) =>
    brand.mark && (!compact || !brand.logo) ? (
      <AppShellFullMark brand={brand} compact={compact} />
    ) : (
      <BrandMark size="sm" look="plain" role="img" aria-label={brand.name}>
        {brand.logo}
      </BrandMark>
    )
  const markHome = (face: React.ReactNode) => {
    const home = brand.href ? (
      <StripHomeLink href={brand.href} label={brand.name}>
        {face}
      </StripHomeLink>
    ) : (
      face
    )
    return brand.menu ? <StripMarkMenu menu={brand.menu}>{home}</StripMarkMenu> : home
  }
  const mark = (
    <div className={cn(column, "flex h-7 items-center overflow-hidden")}>
      <div className={cn("flex h-7 min-w-7 items-center justify-center", canFold && "group-data-folded/app-shell:hidden")}>
        {markHome(markFace(false))}
      </div>
      {canFold && (
        <div className="hidden w-7 justify-center group-data-folded/app-shell:flex">{markHome(markFace(true))}</div>
      )}
    </div>
  )
  const foldToggle = canFold && (
    <RailTip label={folded ? labels.unfoldSidebar : labels.foldSidebar}>
      <Button variant="ghost" size="icon" aria-label={folded ? labels.unfoldSidebar : labels.foldSidebar} onClick={toggleFold} className="shrink-0">
        <PanelLeftIcon />
      </Button>
    </RailTip>
  )
  // Search's command: every section, then each section's pages under its name.
  const searchGroups = [
    { heading: labels.searchGroup, items: [...nav, ...(settings ? [settings] : [])] },
    ...[...nav, ...(settings ? [settings] : [])].filter((item) => item.items?.length).map((item) => ({ heading: item.label, items: item.items! })),
  ]
  const searchDialog = (
    <CommandDialog
      open={searching}
      onOpenChange={setSearching}
      title={labels.search}
      description={fill(labels.searchDescription, { name: brand.name })}
    >
      <Command>
        <CommandInput placeholder={labels.searchPlaceholder} />
        <CommandList>
          <CommandEmpty>{labels.searchEmpty}</CommandEmpty>
          {searchGroups.map((group) => (
            <CommandGroup key={group.heading} heading={group.heading}>
              {group.items.map((item) => (
                <CommandItem key={item.label} value={`${group.heading} ${item.label}`} onSelect={() => go(item)}>
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )

  // On a phone's stage everything that opens rises from the foot.
  const asideRises = staged && room !== null && room < 672
  const asideSheet = aside && mayBeAsideNarrow && (
      <Sheet open={asideSheetOpen} onOpenChange={setAsideSheetOpen}>
        <SheetContent
          side={asideRises ? "bottom" : "right"}
          closeLabel={labels.close}
          className={cn(
            "gap-0 p-0 pb-[env(safe-area-inset-bottom)]",
            asideRises ? "max-h-(--size-sheet-tall) rounded-t-sheet data-[side=bottom]:border-t-0" : "pt-[env(safe-area-inset-top)] data-[side=right]:w-(--size-aside) data-[side=right]:max-w-full"
          )}
        >
          <div className={cn("flex shrink-0 items-center gap-3", asideRises ? "min-h-12 pt-1 pr-14 pl-5" : "h-14 border-b border-border pr-12 pl-4")}>
            <SheetTitle className={cn("min-w-0 flex-1 truncate font-medium", asideRises ? "text-[length:var(--text-heading)] leading-(--text-heading--line-height)" : "text-sm")}>{aside.title}</SheetTitle>
            {aside.control}
          </div>
          <SheetDescription className="sr-only">{aside.title}</SheetDescription>
          <AsideSheetBody aside={aside} rises={asideRises} />
        </SheetContent>
      </Sheet>
    )
  if (list) {
    const at: Record<"list" | "wide" | "phone" | "bar" | "page" | "foot", string> & { column?: string } = listAt[pageScroll ? "page" : staged ? "stage" : "inside"]
    const mayBeStaged = staged && mayBeNarrow
    // The account, then the rows that are only rows: those join Settings.
    const accounts = (foot ?? []).filter((row) => row.menu || row.initials || row.detail)
    const last = [...(settings ? [settings] : []), ...(foot ?? []).filter((row) => !accounts.includes(row))]
    const steps = trail ?? pathToCurrent([...nav, ...last, ...accounts])
    const before = steps.at(-2)
    const leadsBack = Boolean(before?.href || before?.onSelect)
    const phoneHead = phoneLayout?.title !== false
    const wide = listOptions.width === "wide"
    const heading = listOptions.heading !== false
    const inertNow = takeoverOpen || (panelFull && panelOpen)
    // Its button leaves with the list, so focus goes on to the other one.
    const fold = () => {
      toggleFold()
      window.requestAnimationFrame(() => {
        for (const button of root.current?.querySelectorAll<HTMLElement>("[data-list-fold]") ?? []) if (button.checkVisibility()) button.focus({ preventScroll: true })
      })
    }
    const closeMenu = () => setMenuOpen(false)
    // The page's tools: icon buttons (they carry a label) in the frame's own
    // tone, 2 apart, and one filled button 12 after them.
    const toolbar = (actions: React.ReactNode) => actions && (
      <div
        data-slot="app-shell-tools"
        className="flex shrink-0 items-center gap-0.5 [&>[data-variant=ghost][aria-label]]:text-quiet-foreground [&>[data-variant=ghost][aria-label]]:hover:text-muted-foreground [&>[data-variant]:not([aria-label]):not(:first-child)]:ml-2.5"
      >
        {actions}
      </div>
    )
    const tools = toolbar(stripActions)
    const phoneTools = phoneLayout?.action ? toolbar(withoutAction(stripActions, phoneLayout.action.label)) : tools
    const asideFull = aside && !docked
    // The stage: what stands on the picture, and the room the sheet leaves it.
    const figure = staged ? stage?.children : undefined
    const kept = Boolean(figure && stage?.keep && !(panelFull && panel?.open))
    const back = steps.length > 1 && (phoneLayout?.back ?? leadsBack)
    const barShown = !(back && phoneLayout?.footer)
    const stop = sheetStop
    // A phone's page starts with its name and tools. A page that fills its
    // room draws its own top, so there they come only with a phone action.
    const phoneTop = phoneHead && mayBeNarrow && (
      <div data-slot="app-shell-phone-head" {...(figure ? titlePull : undefined)} className={cn("flex min-h-11 shrink-0 flex-wrap items-center justify-between gap-3", figure && "@max-2xl/app-shell:touch-none", contentAlign === "fill" ? (staged ? cn("px-5 pt-3 pb-2", figure && "@max-2xl/app-shell:pt-0") : "px-4 pt-4 pb-2") : staged ? "mb-3" : "mb-6", at.phone)}>
        <div className="flex min-w-min flex-1 basis-0 items-center gap-2">
          {back && (
            <ListLink item={steps[steps.length - 2]} aria-label={`${labels.back}, ${steps[steps.length - 2].label}`} className={cn(listTouchTool, "-ml-3")}>
              <ArrowLeftIcon />
            </ListLink>
          )}
          <h1 className={phoneLayout?.title === "hidden" ? "sr-only" : "min-w-min text-balance wrap-break-word text-[length:var(--text-heading)] leading-(--text-heading--line-height) font-medium"}>{steps.at(-1)?.label}</h1>
          {views && <ListViews views={views} />}
        </div>
        <div
          className={cn(
            "flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2 [&_[data-variant]:not([role=group]_*)]:min-h-9 [&_[data-variant][aria-label]]:size-11 [&_[data-variant][aria-label]_svg]:size-5",
            "[&_[data-slot=page-header]]:w-auto [&_[data-slot=page-header]]:[container-type:normal] [&_[data-slot=page-header-toprow]]:gap-x-0 [&_[data-slot=page-header-actions]_[aria-haspopup]]:border-transparent [&_[data-slot=page-header-actions]_[aria-haspopup]]:bg-transparent",
            // The phone's own action or foot holds the main button, so that one is not
            // here twice. Every other action stays: Save draft in the bar's tools as it
            // is, a Page Header's in its menu.
            (phoneLayout?.action || phoneLayout?.footer) &&
              "[&_[data-slot=app-shell-tools]]:gap-2 [&_[data-slot=app-shell-tools]>[data-variant=default]:not([aria-label])]:hidden [&_[data-slot=page-header-actions]>[data-slot=button]:not([aria-haspopup])]:hidden"
          )}
        >
          {header}
          {phoneTools}
          {asideFull && asideButton}
          {staged && narrow && docked && aside?.closable && !asideShown && (
            <Button ref={asideToggleRef} variant="ghost" size="icon" aria-label={fill(labels.openPanel, { title: aside.title })} onClick={() => setAsideShown(true)}>
              <SideSheetIcon />
            </Button>
          )}
          {phoneLayout?.action && !staged && (
            <Button size="icon" aria-label={phoneLayout.action.label} onClick={phoneLayout.action.onClick}>
              <phoneLayout.action.icon />
            </Button>
          )}
        </div>
      </div>
    )
    return (
      <LabelsContext.Provider value={labels}>
        <RoutingContext.Provider value={routing}>
          <div
            ref={root}
            data-slot="app-shell"
            data-look="list"
            data-scroll={scroll}
            data-app-shell-foldable={canFold ? "" : undefined}
            suppressHydrationWarning
            className={cn(
              "group/app-shell flex w-full bg-background",
              "[--list-end:var(--size-list-end)] [--list-side:var(--size-list)] [--list-start:var(--size-list-start)]",
              wide && "xl:[--list-end:var(--size-list-end-wide)] xl:[--list-side:var(--size-list-wide)] xl:[--list-start:var(--size-list-start-wide)]",
              pageScroll ? "min-h-dvh" : "@container/app-shell relative isolate h-full overflow-hidden",
              className
            )}
          >
            {canFold && <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: foldScript(id, foldedBelow, 0) }} />}
            {skipLink}
            <aside
              data-slot="app-shell-sidebar"
              inert={inertNow}
              className={cn(
                "flex w-(--list-side) shrink-0 flex-col border-r border-border bg-background pt-4.5",
                pageScroll ? "sticky top-0 z-40 h-dvh" : "h-full",
                at.list,
                canFold && "group-data-folded/app-shell:hidden"
              )}
            >
              <div className="flex h-7 shrink-0 items-center justify-between pr-(--list-end) pl-(--list-start)">
                <ListBrand brand={brand} />
                <div className="flex items-center gap-0.5">
                  <ListTool label={labels.search} aria-haspopup="dialog" data-search-trigger="" onClick={onSearch}>
                    <SearchIcon />
                  </ListTool>
                  {canFold && (
                    <ListTool label={labels.foldSidebar} data-list-fold="" onClick={fold}>
                      <PanelLeftIcon />
                    </ListTool>
                  )}
                </div>
              </div>
              {listOptions.content ?? (
                <>
                  <ListNav nav={nav} last={last} label={navLabel} icons={listOptions.icons} className={cn("pr-(--list-end) pb-6 pl-(--list-start)", !listOptions.top && "pt-14")}>
                    {listOptions.top}
                  </ListNav>
                  {(listOptions.foot || accounts.length > 0) && (
                    <div className="flex shrink-0 flex-col gap-4 pr-(--list-end) pb-8 pl-(--list-start)">
                      {listOptions.foot}
                      {accounts.map((row) => (
                        <ListAccount key={row.label} row={row} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </aside>
            <div className={staged ? "relative flex h-full min-w-0 flex-1 overflow-hidden" : "contents"}>
            {mayBeStaged && <ListSky picture={stage?.picture} className={cn(at.phone, !kept && "@2xl/app-shell:hidden")} />}
            {/* A figure the size has no place for is not drawn, so a chart in it is not measured at nothing. */}
            {mayBeStaged && figure && (room === null || room < 672 || (kept && narrow)) && (
              <div
                data-slot="app-shell-stage"
                data-surface="sky"
                inert={inertNow && !panelFull}
                className={cn(
                  "absolute inset-x-0 top-0 flex h-54 flex-col items-center overflow-hidden pt-[calc(--spacing(4)+env(safe-area-inset-top))] text-foreground",
                  at.phone,
                  kept ? "@2xl/app-shell:bottom-(--size-float) @2xl/app-shell:h-auto @2xl/app-shell:pt-14 @2xl/app-shell:[@media(max-height:40rem)]:hidden" : "@2xl/app-shell:hidden"
                )}
              >
                {figure}
              </div>
            )}
            <div
              ref={sheet}
              data-slot="app-shell-column"
              inert={staged ? takeoverOpen : inertNow}
              className={cn(
                "flex min-w-0 flex-col",
                staged ? at.column : cn("flex-1", !pageScroll && "h-full"),
                staged && [
                  "@max-2xl/app-shell:transition-[height] duration-move ease-drum motion-reduce:transition-none",
                  figure ? ["@max-2xl/app-shell:h-(--size-sheet-low)", "@max-2xl/app-shell:h-(--size-sheet)", "@max-2xl/app-shell:h-(--size-sheet-tall)"][stop] : "@max-2xl/app-shell:h-(--size-sheet-tall)",
                  kept ? "@2xl/app-shell:@max-7xl/app-shell:h-(--size-float) @2xl/app-shell:@max-7xl/app-shell:rounded-t-sheet @2xl/app-shell:@max-7xl/app-shell:shadow-sheet @2xl/app-shell:@max-7xl/app-shell:[@media(max-height:40rem)]:h-(--size-sheet-tall)" : "@2xl/app-shell:@max-7xl/app-shell:top-0",
                ]
              )}
            >
              {figure && (
                <button
                  type="button"
                  aria-label={stop === 2 ? labels.pullDown : labels.pullUp}
                  aria-expanded={stop === 2}
                  data-slot="app-shell-grip"
                  {...grip}
                  className={cn("flex h-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-t-sheet active:cursor-grabbing @2xl/app-shell:hidden", listFocus)}
                >
                  <span className="h-1 w-9 rounded-full bg-border" />
                </button>
              )}
              <header
                data-slot="app-shell-bar"
                className={cn(
                  "flex h-[calc(--spacing(16.25)+env(safe-area-inset-top))] shrink-0 items-center justify-between gap-3 border-b border-border bg-background pt-[env(safe-area-inset-top)] pr-3 pl-4",
                  pageScroll && "sticky top-0 z-30",
                  at.bar
                )}
              >
                <div className={at.phone}>
                  <ListBrand brand={brand} />
                </div>
                <div className={cn("flex min-w-0 items-center gap-1", at.wide)}>
                  {canFold && (
                    <div className={cn("hidden group-data-folded/app-shell:flex", at.list)}>
                      <ListTool label={labels.unfoldSidebar} data-list-fold="" onClick={fold}>
                        <PanelLeftIcon />
                      </ListTool>
                    </div>
                  )}
                  {heading && breadcrumb && <h1 className="sr-only">{steps.at(-1)?.label}</h1>}
                  {breadcrumb ?? (
                    <nav aria-label={labels.breadcrumb} className="min-w-0">
                      <ListTrail steps={steps} heading={heading} />
                    </nav>
                  )}
                  {views && (
                    <>
                      <ChevronRightIcon className="size-4 shrink-0 text-quiet-foreground" />
                      <ListViews views={views} />
                    </>
                  )}
                </div>
                {header && !narrow && <div className={cn("min-w-0 flex-1", at.wide)}>{header}</div>}
                {!(narrow && phoneHead) && (
                  <div className={cn("flex shrink-0 items-center gap-0.5 empty:hidden", at.wide)}>
                    {tools}
                    {!(staged && narrow) && docked && aside?.closable && (
                      <Button ref={asideToggleRef} variant="ghost" size="icon" aria-label={asideShown ? labels.hidePanel : labels.showPanel} aria-expanded={asideShown} onClick={() => setAsideShown(!asideShown)}>
                        <SideSheetIcon />
                      </Button>
                    )}
                    {stripEnd}
                  </div>
                )}
                <button type="button" aria-label={labels.menu} aria-haspopup="dialog" aria-expanded={menuOpen} className={cn(listTouchTool, at.phone)} onClick={() => setMenuOpen(true)}>
                  <MenuIcon />
                </button>
              </header>
              <Main id={mainId} tabIndex={-1} className={cn("flex w-full min-w-0 flex-1 flex-col outline-none", !pageScroll && "min-h-0", staged && "relative")} inert={staged && panelFull && panelOpen}>
                {heading && mayBeNarrow && (!phoneHead || (contentAlign === "fill" && !phoneLayout?.action && !staged)) && (
                  <div className={at.phone}>
                    <h1 className="sr-only">{steps.at(-1)?.label}</h1>
                  </div>
                )}
                <ListPage pageScroll={pageScroll} fill={contentAlign === "fill"} viewportRef={setMainRefs}>
                  {contentAlign === "fill" ? (
                    phoneLayout?.action || mayBeStaged ? (
                      <div className="flex min-h-0 w-full flex-1 flex-col">
                        {phoneTop}
                        <div className="flex min-h-0 w-full flex-1 flex-col">{children}</div>
                      </div>
                    ) : (
                      <>
                        {/* The page draws its own top, but not the bar's tools: they are nowhere else on a phone. */}
                        {tools && phoneHead && mayBeNarrow && <div className={cn("flex shrink-0 justify-end px-4 pt-3 [&_[data-variant]]:min-h-9 [&_[data-variant][aria-label]]:size-11 [&_[data-variant][aria-label]_svg]:size-5", at.phone)}>{tools}</div>}
                        {children}
                      </>
                    )
                  ) : (
                    <div data-surface="panel" className={cn("flex w-full flex-1 flex-col px-4 pt-6 pb-16", at.page, staged && figure && "@max-2xl/app-shell:pt-0", kept && "@2xl/app-shell:mx-auto @2xl/app-shell:max-w-2xl @7xl/app-shell:max-w-none")}>
                      {phoneTop}
                      {kept && <StageScene picture={stage?.picture}>{figure}</StageScene>}
                      <div data-slot="app-shell-content" data-align={contentAlign} className={cn("flex w-full min-w-0 flex-col gap-2.5", contentAlign === "center" && "my-auto")}>
                        {children}
                      </div>
                    </div>
                  )}
                </ListPage>
                {floating && (
                  <div data-slot="app-shell-floating" className={cn("z-10 h-0 shrink-0", pageScroll ? "sticky bottom-0" : "relative")}>
                    {floating}
                  </div>
                )}
                {footer && (
                  <div
                    data-slot="app-shell-footer"
                    className={cn("shrink-0 bg-background px-4 pt-3 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]", pageScroll ? "sticky bottom-0 border-t border-border" : "relative", at.foot)}
                  >
                    {!pageScroll && <FootRule {...footerRule} />}
                    {footer}
                  </div>
                )}
                {phoneLayout?.footer && mayBeNarrow && (
                  <div
                    data-slot="app-shell-phone-footer"
                    className={cn(
                      "shrink-0 pt-3",
                      staged ? cn("px-5", stageFoot, barShown ? "pb-1" : "pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]") : "border-t border-border bg-background px-4 pb-[calc(--spacing(3)+env(safe-area-inset-bottom))]",
                      pageScroll && "sticky bottom-0 z-20",
                      at.phone
                    )}
                  >
                    {staged ? <div className="mx-auto w-full @2xl/app-shell:max-w-100">{phoneLayout.footer}</div> : phoneLayout.footer}
                  </div>
                )}
                {mayBeStaged && barShown && <ListBar nav={nav} navLabel={navLabel} action={phoneLayout?.action} menuOpen={menuOpen} onMenu={() => setMenuOpen(true)} className={at.phone} />}
              </Main>
              {staged && panel && panelOpen && panelFull && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label={panel.title}
                  data-slot="app-shell-phone-panel"
                  data-surface="panel"
                  className={cn("absolute inset-x-0 bottom-0 z-10 flex flex-col bg-sheet [--background:var(--sheet)] animate-in fade-in-0 duration-quick ease-drum", figure ? "top-6 @2xl/app-shell:top-0" : "top-0", "@7xl/app-shell:hidden")}
                >
                  <div className="flex min-h-11 shrink-0 items-center gap-1 px-2 @2xl/app-shell:min-h-14">
                    <button ref={phoneBack} type="button" aria-label={fill(labels.backFrom, { title: panel.title })} className={listTouchTool} onClick={() => panel.onOpenChange(false)}>
                      <ArrowLeftIcon />
                    </button>
                    <h2 className="min-w-0 flex-1 text-heading font-medium wrap-break-word">{panel.showTitle === false ? <span className="sr-only">{panel.title}</span> : panel.title}</h2>
                    {panel.control}
                  </div>
                  <ScrollProgress className="min-h-0 flex-1">
                    <div className="mx-auto w-full px-5 pt-2 pb-6 @2xl/app-shell:max-w-110">{panel.children}</div>
                  </ScrollProgress>
                  {panel.foot && <div className={cn("px-5 pt-2 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]", stageFoot)}><div className="mx-auto w-full @2xl/app-shell:max-w-100">{panel.foot}</div></div>}
                </div>
              )}
            </div>
            </div>
            {panel && panelOpen && !panelFull ? (
              <aside aria-label={panel.title} className="contents">
                <ListColumn aside={panel} headingRef={panelHeading} onClose={() => panel.onOpenChange(false)} pageScroll={pageScroll} />
              </aside>
            ) : (
              docked && aside && asideShown && (
                <aside ref={asideElement} aria-labelledby={asideTitleId} data-slot="app-shell-aside" className={cn("contents", staged ? "@max-5xl/app-shell:hidden" : at.wide)}>
                  <ListColumn aside={aside} titleId={asideTitleId} onClose={aside.closable ? () => setAsideShown(false) : undefined} pageScroll={pageScroll} />
                </aside>
              )
            )}
            <Sheet open={menuOpen && mayBeNarrow} onOpenChange={setMenuOpen}>
              <SheetContent side="left" showCloseButton={false} className={cn("w-full gap-0 bg-background p-0 pt-[env(safe-area-inset-top)] data-[side=left]:w-full data-[side=left]:border-r-0", room !== null && room >= 672 && staged ? "data-[side=left]:max-w-80" : "data-[side=left]:max-w-none")}>
                <SheetTitle className="sr-only">{labels.menu}</SheetTitle>
                <SheetDescription className="sr-only">{navLabel}</SheetDescription>
                <div className="flex h-16 shrink-0 items-center justify-between pr-3 pl-4">
                  <ListBrand brand={brand} onPicked={closeMenu} />
                  <div className="flex items-center [&_[data-variant]]:size-11 [&_[data-variant]_svg]:size-5">
                    {stripEnd}
                    <button type="button" aria-label={labels.close} className={listTouchTool} onClick={closeMenu}>
                      <CloseIcon />
                    </button>
                  </div>
                </div>
                <div className="px-4 pt-5 pb-6">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    data-search-trigger=""
                    className={cn("flex h-11 w-full items-center gap-2 rounded-lg bg-background px-3 text-left text-muted-foreground shadow-xs inset-ring inset-ring-control-edge", listLead, listFocus)}
                    onClick={() => {
                      closeMenu()
                      onSearch()
                    }}
                  >
                    <SearchIcon className="size-5 text-quiet-foreground" />
                    {labels.search}
                  </button>
                </div>
                <ListNav nav={nav} last={last} label={navLabel} touch icons={listOptions.icons} onPicked={closeMenu} className={cn("px-4", accounts.length ? "pb-6" : "pb-12")} />
                {accounts.length > 0 && (
                  <div className="shrink-0 border-t border-border px-4 pt-3 pb-[calc(--spacing(3)+env(safe-area-inset-bottom))]">
                    {accounts.map((row) => (
                      <ListAccount key={row.label} row={row} touch onPicked={closeMenu} />
                    ))}
                  </div>
                )}
              </SheetContent>
            </Sheet>
            {asideFull && asideSheet}
            {searchDialog}
            {overlays}
          </div>
        </RoutingContext.Provider>
      </LabelsContext.Provider>
    )
  }
  return (
    <LabelsContext.Provider value={labels}>
    <RoutingContext.Provider value={routing}>
    <div
      ref={root}
      data-slot="app-shell"
      data-look={look}
      data-app-shell-foldable={canFold ? "" : undefined}
      data-gutter={gutter}
      // The fold script below sets data-folded before React hydrates (a
      // narrow window, or the stored choice), so the first paint is already
      // right; React is told that attribute is meant to differ.
      suppressHydrationWarning
      className={cn(
        "group/app-shell @container/app-shell relative isolate flex h-full w-full flex-col overflow-hidden bg-sidebar",
        className
      )}
    >
      {canFold && <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: foldScript(id, foldedBelow, aside && asideShown ? (asideHalf ? -1 : asideDefault) : 0) }} />}
      {skipLink}
      <div
        inert={takeoverOpen || (panelFull && panelOpen)}
        className={cn(
          "flex min-h-0 flex-1 flex-col gap-3 p-3 pr-[calc(--spacing(3)+env(safe-area-inset-right))] pl-[calc(--spacing(3)+env(safe-area-inset-left))] pt-[calc(--spacing(3)+env(safe-area-inset-top))]",
          side && "@3xl/app-shell:gap-0 @3xl/app-shell:p-1"
        )}
      >
        {/* The top strip: from 768 the mark over the sidebar, then over the
            panel the fold button and the breadcrumb, Search centred on the
            panel and the strip's end (a theme switch) at its end. On a
            phone the mark, the menu, the page's name and Search's icon. */}
        <div data-slot="app-shell-strip" className={cn("flex h-7 shrink-0 items-center gap-3", side && "@3xl/app-shell:hidden")}>
          {mayBeNarrow && (
            <div className="flex min-w-0 flex-1 items-center gap-2 px-3 @3xl/app-shell:hidden">
              {markHome(markFace(true))}
              <Button variant="ghost" size="icon" className="relative after:absolute after:-inset-2" aria-label={labels.openMenu} onClick={() => setMenuOpen(true)}>
                <PanelLeftIcon />
              </Button>
              {breadcrumb ? (
                <div className="min-w-0 flex-1 text-sm [&_[data-slot=breadcrumb-section]]:hidden [&_[data-slot=breadcrumb-list]]:flex-nowrap [&_[data-slot=breadcrumb-item]]:min-w-0">{breadcrumb}</div>
              ) : (
                <span className="min-w-0 flex-1 truncate text-sm">{currentPage(allRows)?.label ?? currentSection(allRows)?.label}</span>
              )}
              {stripActions && <div className="flex shrink-0 items-center gap-1">{stripActions}</div>}
              <Button variant="ghost" size="icon" className="relative after:absolute after:-inset-2" aria-label={labels.search} aria-haspopup="dialog" onClick={onSearch}>
                <SearchIcon />
              </Button>
            </div>
          )}
          {!narrow && !side && (
            <>
              {mark}
              {/* Over the panel, three columns: the two sides share what Search
                  leaves, so Search sits on the panel's centre. */}
              <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 @max-3xl/app-shell:hidden">
                <div className="flex min-w-0 items-center gap-2 pl-1.5">
                  {foldToggle}
                  <StripCrumbs nav={allRows} breadcrumb={breadcrumb} />
                </div>
                <div className="hidden @5xl/app-shell:block">
                  <StripSearch onSearch={onSearch} />
                </div>
                <div className="col-start-3 flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" aria-label={labels.search} aria-haspopup="dialog" onClick={onSearch} className="@5xl/app-shell:hidden">
                    <SearchIcon />
                  </Button>
                  {stripActions && <div className="mr-2 flex items-center gap-3">{stripActions}</div>}
                  {stripEnd}
                </div>
              </div>
            </>
          )}
        </div>
        <div className={cn("flex min-h-0 flex-1 gap-3", side && "@3xl/app-shell:gap-1")}>
          {!narrow && side && (
            <div
              data-slot="app-shell-sidebar"
              className={cn(
                "h-full shrink-0 overflow-hidden transition-[width] duration-move ease-even motion-reduce:transition-none @max-3xl/app-shell:hidden",
                canFold ? "w-69 group-data-folded/app-shell:w-13 group-data-folded/app-shell:overflow-visible" : "w-69"
              )}
            >
              <SideSidebar
                rows={rows}
                mark={markHome(markFace(false))}
                foldedMark={canFold ? markHome(markFace(true)) : undefined}
                onSearch={onSearch}
                onViewport={setSidebarViewport}
              />
            </div>
          )}
          {/* The sidebar clips its list while it opens, with 4 of room past
              the rows on each side, so their focus ring and fills are never cut. */}
          {!narrow && !side && (
            <div
              data-slot="app-shell-sidebar"
              className={cn(
                column,
                "-mx-1 h-full overflow-hidden px-1 @max-3xl/app-shell:hidden",
                canFold ? "w-58 group-data-folded/app-shell:w-9 group-data-folded/app-shell:overflow-visible" : "w-58"
              )}
            >
              <div className={cn("h-full w-56", canFold && "group-data-folded/app-shell:hidden")}>
                <StripSidebar {...rows} onViewport={setSidebarViewport} />
              </div>
              {canFold && (
                <div className="hidden h-full group-data-folded/app-shell:block">
                  <StripRail {...rows} />
                </div>
              )}
            </div>
          )}
          {!narrow && (
            // The sidebar's edge ticks, on the panel's left edge, the panel's
            // full height; a zero width spot that takes back the gap it adds.
            <div aria-hidden="true" className={cn("relative w-0 shrink-0 @max-3xl/app-shell:hidden", side ? "-mr-1" : "-mr-3", canFold && "group-data-folded/app-shell:hidden")}>
              <ScrollEdge target={sidebarViewport} corner="var(--radius-lg)" className="absolute inset-y-0 right-0 w-1.5" />
            </div>
          )}
          <div
            data-slot="app-shell-panel"
            data-surface="panel"
            className={cn(
              "relative flex min-w-0 flex-1 overflow-hidden rounded-lg border border-(--panel-edge) bg-sheet shadow-(--panel-shadow)",
              side && "@3xl/app-shell:rounded-2xl",
              docked ? "flex-row" : "flex-col"
            )}
          >
            {docked && aside ? (
              // Before the measure, below 1024 the edge and the aside stay out
              // (their own inline display needs the important flag).
              <ResizablePanelGroup orientation="horizontal" className="min-w-0 flex-1 @max-5xl/app-shell:[&>:not(:first-child)]:hidden!">
                <ResizablePanel id={`${panelIds}main`} minSize={320}>
                  {main}
                </ResizablePanel>
                {asideShown && (
                  <>
                    <ResizableHandle data-aside-edge="" aria-label={labels.panelWidth} />
                    <ResizablePanel
                      id={`${panelIds}aside`}
                      panelRef={asidePanel}
                      defaultSize={asideStart}
                      minSize={asideWidths[0]}
                      maxSize={asideHalf ? undefined : asideWidths[asideWidths.length - 1]}
                      groupResizeBehavior={asideHalf ? "preserve-relative-size" : "preserve-pixel-size"}
                    >
                      <aside ref={asideElement} aria-labelledby={asideTitleId} data-slot="app-shell-aside" className="flex h-full flex-col">
                        <AppShellAsidePanel aside={aside} titleId={asideTitleId} onClose={() => setAsideShown(false)} />
                      </aside>
                    </ResizablePanel>
                  </>
                )}
              </ResizablePanelGroup>
            ) : (
              main
            )}
            {panel && panelOpen && !narrow && (
              <aside
                aria-label={panel.title}
                style={{ width: `min(${panelWidth}px, 60%)` }}
                className="absolute inset-y-0 right-0 z-10 flex flex-col border-l border-(--panel-edge) bg-sheet shadow-paper"
              >
                {panelBody}
              </aside>
            )}
            {mayBeNarrow && dockLayout && (
              <div className="contents @3xl/app-shell:hidden">
                <PhoneDock nav={nav} navLabel={navLabel} onMenu={() => setMenuOpen(true)} />
              </div>
            )}
          </div>
        </div>
      </div>

      {mayBeNarrow && (
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetContent
            side="left"
            closeLabel={labels.close}
            className="w-75 p-3 pt-[calc(--spacing(3)+env(safe-area-inset-top))] pb-[calc(--spacing(3)+env(safe-area-inset-bottom))]"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>{brand.name}</SheetTitle>
              <SheetDescription>{navLabel}</SheetDescription>
            </SheetHeader>
            <StripSidebar {...rows} compact onPicked={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>
      )}

      {asideSheet}

      {searchDialog}

      {overlays}
    </div>
    </RoutingContext.Provider>
    </LabelsContext.Provider>
  )
}

export { AppShell, AppShellAsidePanel, AppShellColumn, AppShellColumns, AppShellFigure, AppShellLead, appShellListRow, useSearchShortcut }
export type {
  AppShellAction,
  AppShellAsideStepper,
  AppShellAsideWidth,
  AppShellBrand,
  AppShellNavItem,
  AppShellAside,
  AppShellFootRow,
  AppShellList,
  AppShellPanel,
  AppShellLabels,
  AppShellPhoneLayout,
  AppShellStage,
  AppShellTakeover,
  AppShellViews,
}

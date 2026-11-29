"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronsUpDownIcon, XIcon, type IconComponent } from "@/components/icons"
import { useIsMobile } from "@/hooks/use-mobile"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button, buttonVariants } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { NavItem, NavItemTrailing } from "@/components/ui/nav-item"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// App Shell: the frame of an app, built on the Sidebar. At the left the
// Sidebar, collapsible to icons, with the app's brand on top (name and logo,
// the logo on Primary, which the brand layer sets), the nav, and the account
// at the foot (Avatar and name, opening a Menu). In the middle the main
// panel: a 48px bar with the sidebar toggle and the page's name, then an
// optional Page Header and the page, scrolling with ticks. At the right an
// optional panel (details, a booking) that opens and closes, resizable on
// Resizable, its width kept per shell id. Over everything, an optional
// takeover: a focused task that fills the shell.
// Below 1024 the sidebar is a Sheet; below 768 the right panel is one too.
// When pushing the page aside would leave it narrower than 768 (a list's
// columns, a filter row), the right panel sits over the right of the page
// instead, with no dimming; with room, it pushes the page as before.
// Keyboard: a skip link to the main panel comes first; Cmd+B (Ctrl+B) folds
// the sidebar; Esc closes the takeover, else the right panel, and focus goes
// back to what opened it. The shell fills its parent: give it a height (the
// window's, h-svh, in an app).

type AppShellBrand = { name: string; logo: React.ReactNode; detail?: string }

type AppShellNavItem = {
  label: string
  icon: IconComponent
  href?: string
  active?: boolean
  count?: string
  onSelect?: () => void
}

type AppShellAccount = { name: string; detail?: string; initials: string; menu: React.ReactNode }

type AppShellPanel = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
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

// The page keeps at least this much width beside a pushing right panel.
const pageRoom = 768

function readPanelWidth(id: string) {
  if (typeof window === "undefined") return 360
  try {
    const stored = Number(window.localStorage.getItem(panelWidthKey(id)))
    return stored >= 280 ? stored : 360
  } catch {
    return 360
  }
}

// The brand row: the logo on a Brand Mark, then the name.
function AppShellBrandRow({ brand }: { brand: AppShellBrand }) {
  return (
    <div className="flex h-12 items-center gap-2.5 px-2 group-data-[collapsible=icon]:px-0">
      <BrandMark>{brand.logo}</BrandMark>
      <span className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
        <span className="truncate text-sm font-medium">{brand.name}</span>
        {brand.detail && <span className="truncate text-xs text-muted-foreground">{brand.detail}</span>}
      </span>
    </div>
  )
}

// Nav items are Nav items; folded to icons each keeps its icon and shows its
// name in a tooltip on the right.
function AppShellNavList({ items, label }: { items: AppShellNavItem[]; label: string }) {
  const { state, isMobile, setOpenMobile } = useSidebar()
  const folded = state === "collapsed" && !isMobile
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <nav aria-label={label}>
          <SidebarMenu>
            {items.map(({ label: name, icon: Icon, href = "#", active, count, onSelect }) => (
              <SidebarMenuItem key={name}>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <NavItem
                        href={href}
                        active={active}
                        aria-label={folded ? name : undefined}
                        onClick={(event) => {
                          if (onSelect) {
                            event.preventDefault()
                            onSelect()
                            setOpenMobile(false)
                          }
                        }}
                        className="group-data-[collapsible=icon]:px-2"
                      />
                    }
                  >
                    <Icon />
                    <span className="truncate group-data-[collapsible=icon]:hidden">{name}</span>
                    {count && (
                      <NavItemTrailing className="group-data-[collapsible=icon]:hidden">{count}</NavItemTrailing>
                    )}
                  </TooltipTrigger>
                  <TooltipContent side="right" hidden={!folded}>
                    {name}
                  </TooltipContent>
                </Tooltip>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

// The account at the foot: Avatar, name and a detail, opening a Menu above.
function AppShellAccountMenu({ account }: { account: AppShellAccount }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label={`Account: ${account.name}`}
            className="flex h-12 w-full min-w-0 items-center gap-2.5 rounded-md px-2 text-left text-sm transition-colors duration-quick hover:bg-sidebar-hover aria-expanded:bg-sidebar-accent group-data-[collapsible=icon]:px-0 motion-reduce:transition-none"
          />
        }
      >
        <Avatar className="size-8 shrink-0">
          <AvatarFallback>{account.initials}</AvatarFallback>
        </Avatar>
        <span className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
          <span className="truncate font-medium">{account.name}</span>
          {account.detail && <span className="truncate text-xs text-muted-foreground">{account.detail}</span>}
        </span>
        <ChevronsUpDownIcon className="size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-56">
        {account.menu}
      </DropdownMenuContent>
    </DropdownMenu>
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
  return (
    <div className="flex shrink-0 items-start gap-3 border-b border-border px-5 py-3">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 ref={headingRef} tabIndex={-1} className="truncate text-sm font-medium outline-none">
          {title}
        </h2>
        {description && <p className="truncate text-sm text-muted-foreground">{description}</p>}
      </div>
      <Button variant="ghost" size="icon-sm" aria-label="Close panel" onClick={onClose}>
        <XIcon />
      </Button>
    </div>
  )
}

function AppShell({
  id = "app-shell",
  brand,
  nav,
  navLabel = "Main",
  account,
  title,
  header,
  panel,
  takeover,
  defaultSidebarOpen = true,
  className,
  children,
}: {
  // Keeps the right panel's width between visits.
  id?: string
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel?: string
  account?: AppShellAccount
  // The current page's name in the main bar.
  title?: React.ReactNode
  // A Page Header, above the page.
  header?: React.ReactNode
  panel?: AppShellPanel
  takeover?: AppShellTakeover
  defaultSidebarOpen?: boolean
  className?: string
  children: React.ReactNode
}) {
  const mainId = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const panelHeading = React.useRef<HTMLHeadingElement>(null)
  const takeoverRef = React.useRef<HTMLDivElement>(null)
  // What had focus when the panel or the takeover opened, to go back to.
  const panelOpener = React.useRef<HTMLElement | null>(null)
  const takeoverOpener = React.useRef<HTMLElement | null>(null)
  const narrow = useIsMobile()
  const panelOpen = Boolean(panel?.open)
  const takeoverOpen = Boolean(takeover?.open)
  // The width of the page and panel area, to choose push or over.
  const area = React.useRef<HTMLDivElement>(null)
  const [areaWidth, setAreaWidth] = React.useState(0)
  React.useLayoutEffect(() => {
    const element = area.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setAreaWidth(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const panelWidth = readPanelWidth(id)
  const panelOver = areaWidth - panelWidth < pageRoom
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
      if (!narrow) panelHeading.current?.focus({ preventScroll: true })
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
  React.useEffect(() => {
    const element = root.current
    if (!element) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      if (takeoverOpen) {
        event.preventDefault()
        closeTakeover?.(false)
      } else if (panelOpen && !narrow) {
        event.preventDefault()
        closePanel?.(false)
      }
    }
    element.addEventListener("keydown", onKeyDown)
    return () => element.removeEventListener("keydown", onKeyDown)
  }, [takeoverOpen, panelOpen, narrow, closeTakeover, closePanel])

  const page = (
    <ScrollProgress className="h-full">
      <div className="flex min-h-full flex-col gap-6 p-6 md:p-8">
        {header}
        {children}
      </div>
    </ScrollProgress>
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

  return (
    <div ref={root} data-slot="app-shell" className={cn("relative isolate flex h-full w-full overflow-hidden bg-background", className)}>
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
        Skip to main content
      </a>
      <SidebarProvider
        defaultOpen={defaultSidebarOpen}
        mobileBreakpoint={1024}
        inert={takeoverOpen}
        className="h-full min-h-0"
      >
        <Sidebar collapsible="icon" className="absolute h-full">
          <SidebarHeader>
            <AppShellBrandRow brand={brand} />
          </SidebarHeader>
          <SidebarContent>
            <AppShellNavList items={nav} label={navLabel} />
          </SidebarContent>
          {account && (
            <SidebarFooter>
              <AppShellAccountMenu account={account} />
            </SidebarFooter>
          )}
          <SidebarRail />
        </Sidebar>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
            <SidebarTrigger />
            {title && (
              <>
                <Separator orientation="vertical" className="my-auto h-4" />
                <span className="truncate pl-1 text-sm font-medium">{title}</span>
              </>
            )}
          </div>
          <div ref={area} className="relative min-h-0 flex-1">
            {/* The page stays mounted while the panel comes and goes. */}
            <ResizablePanelGroup id={`${id}-panels`} orientation="horizontal">
              <ResizablePanel id="main" minSize={320}>
                <main id={mainId} tabIndex={-1} className="h-full outline-none">
                  {page}
                </main>
              </ResizablePanel>
              {panel && panelOpen && !narrow && !panelOver && (
                <>
                  <ResizableHandle />
                  <ResizablePanel
                    id="panel"
                    defaultSize={readPanelWidth(id)}
                    minSize={280}
                    maxSize="60%"
                    groupResizeBehavior="preserve-pixel-size"
                    onResize={(size) => {
                      try {
                        window.localStorage.setItem(panelWidthKey(id), String(Math.round(size.inPixels)))
                      } catch {}
                    }}
                  >
                    <aside aria-label={panel.title} className="flex h-full flex-col bg-background">
                      {panelBody}
                    </aside>
                  </ResizablePanel>
                </>
              )}
            </ResizablePanelGroup>
            {panel && panelOpen && !narrow && panelOver && (
              <aside
                aria-label={panel.title}
                style={{ width: `min(${panelWidth}px, 60%)` }}
                className="absolute inset-y-0 right-0 z-10 flex flex-col border-l border-border bg-background shadow-paper"
              >
                {panelBody}
              </aside>
            )}
          </div>
        </div>
      </SidebarProvider>

      {panel && narrow && (
        <Sheet open={panelOpen} onOpenChange={panel.onOpenChange}>
          <SheetContent side="right" className="gap-0">
            <SheetHeader className="border-b border-border">
              <SheetTitle>{panel.title}</SheetTitle>
              {panel.description && <SheetDescription>{panel.description}</SheetDescription>}
            </SheetHeader>
            <ScrollProgress className="min-h-0 flex-1">
              <div className="p-4">{panel.children}</div>
            </ScrollProgress>
          </SheetContent>
        </Sheet>
      )}

      {takeover && (takeoverOpen || takeoverLeaving) && (
        <div
          ref={takeoverRef}
          role="dialog"
          aria-modal="true"
          aria-label={takeover.title}
          tabIndex={-1}
          inert={!takeoverOpen}
          data-slot="app-shell-takeover"
          data-leaving={takeoverOpen ? undefined : ""}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !takeoverOpen) setTakeoverLeaving(false)
          }}
          className="absolute inset-0 z-30 flex flex-col bg-background outline-none animate-in fade-in-0 duration-quick ease-drum data-leaving:animate-out data-leaving:fade-out-0 data-leaving:duration-overlay data-leaving:ease-even"
        >
          <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
            <Button variant="ghost" size="icon-sm" aria-label={`Close ${takeover.title}`} onClick={() => takeover.onOpenChange(false)}>
              <XIcon />
            </Button>
            <Separator orientation="vertical" className="my-auto h-4" />
            <h2 className="truncate pl-1 text-sm font-medium">{takeover.title}</h2>
            {takeover.actions && <div className="ml-auto flex items-center gap-2">{takeover.actions}</div>}
          </div>
          <ScrollProgress className="min-h-0 flex-1">
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6 md:p-10">{takeover.children}</div>
          </ScrollProgress>
        </div>
      )}
    </div>
  )
}

export { AppShell }
export type { AppShellBrand, AppShellNavItem, AppShellAccount, AppShellPanel, AppShellTakeover }

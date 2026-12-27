"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronLeftIcon } from "@/components/icons"
import { AppShell, type AppShellBrand, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { ReadingColumn } from "@/components/ui/page-column"
import { PageHeader } from "@/components/ui/page-header"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Toolbar } from "@/components/ui/toolbar"

// Course Frame: the frame of a course's screens and of a long read, with or
// without a sidebar, from the same content. Without one (the default) the
// page has no chrome but a quiet top row 56 tall across the window: back to
// where you came from on the left (a ghost button with its chevron; on a
// home screen the app's brand), the
// app's tools and the theme on the right, every button 36. The content sits
// in one column under it on the reading register, so every piece in it
// takes a reading page's type, gaps and widths: words 560 wide with
// pictures and tables running to 680 (text, as Reading Column), 680
// throughout (wide), 480 (narrow, for one card at a time) or 1200 (open, for
// a page led by its picture, with Course Columns under it), 24 from the
// edges on a phone and 32 from 768. opener is for a page that opens on Intro
// Card's picture, which carries its own way back: on a phone the top row
// leaves and the picture starts 12 from the edges; from 768 the row stays.
// dock is the page's actions again, floating at the foot, there only once
// the opener's own have scrolled out of view. rail
// puts a column 200 wide beside the text from 1024 (Section Reader
// Contents, a course's places); below 1024 it is not shown. With sidebar,
// the same content sits in App Shell's sidebar look: the brand, Search and
// the course's nav (Home, Lessons, Practice, the library), the trail in the
// panel's top row with the tools at its end (from 768: on a phone the
// shell's own top row already holds Search and the menu, so tools are not
// shown twice). bar is an optional António Toolbar floating at the foot;
// course screens no longer use it (a task's actions sit in its sticky row
// or at its end), it stays for apps that do; barDocked puts it on the bottom
// edge of a phone, as wide as the window.

type CourseFrameSidebar = {
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel?: string
  settings?: AppShellNavItem
  trail?: React.ReactNode
}

function CourseFrame({
  sidebar,
  back,
  brand,
  tools,
  bar,
  barLabel = "Actions",
  barDocked = false,
  width = "text",
  opener = false,
  dock,
  dockLabel = "Page actions",
  rail,
  className,
  children,
}: {
  sidebar?: CourseFrameSidebar
  back?: { label: string; href?: string; onClick?: () => void }
  // Without back: the app's mark and name at the top row's start (a home screen).
  brand?: AppShellBrand
  tools?: React.ReactNode
  bar?: React.ReactNode
  barLabel?: string
  // On a phone, the bar at the window's bottom edge, full width.
  barDocked?: boolean
  width?: "text" | "wide" | "narrow" | "open"
  // The page opens on Intro Card's picture.
  opener?: boolean
  // The opener's actions once they are out of view: an icon button, the main one, an icon button.
  dock?: React.ReactNode
  dockLabel?: string
  // Beside the text from 1024: contents, a course's places.
  rail?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  const page = React.useRef<HTMLDivElement>(null)
  const zone = <ReadingColumn bare width={width}>{children}</ReadingColumn>
  const body = rail ? (
    <div className="mx-auto flex w-full max-w-294 justify-center gap-12">
      <aside data-slot="course-frame-rail" className="w-50 shrink-0 max-lg:hidden">
        <div className={cn("sticky", sidebar ? "top-2" : "top-16")}>{rail}</div>
      </aside>
      <div className="w-full max-w-170 min-w-0">{zone}</div>
      {/* As wide as the rail, so the text stands in the middle of a wide window. */}
      {!sidebar && <div aria-hidden="true" className="w-50 shrink-0 max-xl:hidden" />}
    </div>
  ) : (
    zone
  )
  const toolbar = bar && (
    <Toolbar aria-label={barLabel} docked={barDocked} className="max-w-full shadow-paper">
      {bar}
    </Toolbar>
  )

  if (sidebar)
    return (
      <AppShell
        id="course-frame"
        look="sidebar"
        contentAlign="top"
        brand={sidebar.brand}
        nav={sidebar.nav}
        navLabel={sidebar.navLabel}
        settings={sidebar.settings}
        stripEnd={<ThemeToggle className="border border-border bg-sheet" />}
        breadcrumb={sidebar.trail}
        header={
          <PageHeader look="toprow">
            <div className="col-span-full flex items-center justify-end gap-1 max-md:hidden">{tools}</div>
          </PageHeader>
        }
        floating={
          toolbar ? (
            <div className="absolute inset-x-0 bottom-3 flex justify-center px-3">{toolbar}</div>
          ) : (
            dock && <CourseDock page={page} label={dockLabel} className="absolute">{dock}</CourseDock>
          )
        }
        className={className}
      >
        <div ref={page} data-slot="course-frame" className={cn("w-full", (bar || dock) && "pb-20")}>
          {body}
        </div>
      </AppShell>
    )

  const BackTag = back?.href ? "a" : "button"
  return (
    <div ref={page} data-slot="course-frame" className={cn("min-h-svh bg-background", opener && "[--opener-less:--spacing(6)] md:[--opener-less:--spacing(22)]", bar || dock ? "pb-28" : "pb-24", className)}>
      <header className={cn("flex h-14 items-center justify-between gap-2 px-4 md:px-6", opener && "max-md:hidden")}>
        {back ? (
          <Button variant="ghost" className="-ms-1 h-9 gap-1 px-2 text-sm" nativeButton={BackTag === "button"} render={<BackTag href={back.href} onClick={back.onClick} />}>
            <ChevronLeftIcon />
            {back.label}
          </Button>
        ) : brand ? (
          <span className="flex items-center gap-2 text-sm font-medium text-foreground">
            {brand.mark ?? (
              <>
                <span aria-hidden className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground [&_svg]:size-4">{brand.logo}</span>
                {brand.name}
              </>
            )}
          </span>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1 [&>[data-slot=button]]:size-9">
          {tools}
          <ThemeToggle className="size-9" />
        </div>
      </header>
      <main
        className={cn(
          "w-full",
          opener ? "px-5 pt-3 max-md:[--opener-out:--spacing(-2)] max-md:[--opener-wide:calc(100%+--spacing(4))] md:px-8 md:pt-2" : "px-6 pt-8 md:px-8 md:pt-16"
        )}
      >
        {body}
      </main>
      {!toolbar && dock && <CourseDock page={page} label={dockLabel} className="fixed z-20">{dock}</CourseDock>}
      {toolbar && <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center px-3 md:bottom-6">{toolbar}</div>}
    </div>
  )
}

// The dock: it watches the opener's own actions and comes in once they have
// gone up out of view.
function CourseDock({ page, label, className, children }: { page: React.RefObject<HTMLDivElement | null>; label: string; className?: string; children: React.ReactNode }) {
  const [shown, setShown] = React.useState(false)
  React.useEffect(() => {
    const actions = page.current?.querySelector("[data-slot=intro-card-actions]")
    if (!actions) return
    const watch = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight / 2))
    watch.observe(actions)
    return () => watch.disconnect()
  }, [page])
  return (
    <div
      data-slot="course-dock"
      role="group"
      aria-label={label}
      inert={!shown}
      className={cn(
        "pointer-events-none inset-x-0 bottom-0 flex justify-center gap-2.5 bg-linear-to-t from-background from-40% to-transparent px-5 pt-11 pb-5 transition duration-quick motion-reduce:transition-none",
        "*:data-[slot=button]:pointer-events-auto *:data-[slot=button]:h-12.5 *:data-[slot=button]:min-w-12.5 *:data-[slot=button]:rounded-full *:data-[slot=button]:text-copy *:data-[slot=button]:not-data-[size^=icon]:px-6 *:data-[variant=surface]:bg-popover *:data-[variant=surface]:shadow-paper",
        !shown && "invisible translate-y-3 opacity-0",
        className
      )}
    >
      {children}
    </div>
  )
}

// CourseColumns: an open page's two columns from 768: what you act on
// (start: the audio, the parts) beside what you read, which is the wider
// one. On a phone they stack, start first.
function CourseColumns({ start, className, children }: { start: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div data-slot="course-columns" className={cn("grid gap-7 [--prose-out:0px] [--prose-wide:100%] md:grid-cols-[5fr_6fr] md:gap-11 lg:gap-18", className)}>
      <div className="flex min-w-0 flex-col gap-2 md:gap-6">{start}</div>
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
    </div>
  )
}

// CourseHeading: a screen's own heading inside the frame: a quiet line
// above (where it sits), the title with something after it (a listen
// button), and a lead under it. The title takes the page's title step;
// size "page" (the default) sets the line under it at the lead step, size
// "task" (practice, an exam) at the copy step.
// CourseSection: a part of a screen under a heading at the section step,
// with a quiet note or an action at the heading's end.

function CourseHeading({
  eyebrow,
  title,
  after,
  line,
  lang,
  size = "page",
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  after?: React.ReactNode
  line?: React.ReactNode
  lang?: string
  size?: "page" | "task"
  className?: string
}) {
  const page = size === "page"
  return (
    <div data-slot="course-heading" data-size={size} className={cn("flex flex-col", className)}>
      {eyebrow && <p className="text-sm text-muted-foreground">{eyebrow}</p>}
      <div className={cn("flex items-start justify-between gap-4", page ? "mt-3" : "mt-2")}>
        <h1
          lang={lang}
          className="font-(--title-weight,500) text-foreground text-[length:var(--text-page-title)] leading-(--text-page-title--line-height) tracking-(--text-page-title--letter-spacing)"
        >
          {title}
        </h1>
        {after && <div className="flex shrink-0 items-center gap-1 pt-1">{after}</div>}
      </div>
      {line && <p className={cn("text-muted-foreground", page ? "mt-4 text-[length:var(--text-lead)] leading-(--text-lead--line-height)" : "mt-2 text-[length:var(--text-copy)] leading-(--text-copy--line-height)")}>{line}</p>}
    </div>
  )
}

function CourseSection({
  title,
  note,
  action,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: React.ReactNode; note?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section data-slot="course-section" className={cn("flex flex-col gap-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium text-foreground">{title}</h2>
        {note && <span className="text-sm text-muted-foreground tabular-nums">{note}</span>}
        {action}
      </div>
      {children}
    </section>
  )
}

export { CourseColumns, CourseFrame, CourseHeading, CourseSection, type CourseFrameSidebar }

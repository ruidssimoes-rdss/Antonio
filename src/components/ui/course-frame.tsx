"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronLeftIcon } from "@/components/icons"
import { AppShell, type AppShellBrand, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Toolbar } from "@/components/ui/toolbar"

// Course Frame: the frame of a course's screens and of a long read, with or
// without a sidebar, from the same content. Without one (the default) the
// page has no chrome but a quiet top row 56 tall across the window: back to
// where you came from on the left (a ghost button with its chevron; on a
// home screen the app's brand), the
// app's tools and the theme on the right, every button 36. The content sits
// in one column under it, 680 wide (text), 768 (wide) or 480 (narrow, for
// one card at a time), 20 from the edges on a phone and 32 from 768. rail
// puts a column 200 wide beside the text from 1024 (Section Reader
// Contents, a course's places); below 1024 it is not shown. With sidebar,
// the same content sits in App Shell's sidebar look: the brand, Search and
// the course's nav (Home, Lessons, Practice, the library), the trail in the
// panel's top row with the tools at its end (from 768: on a phone the
// shell's own top row already holds Search and the menu, so tools are not
// shown twice). bar is an optional António Toolbar floating at the foot;
// course screens no longer use it (a task's actions sit in its sticky row
// or at its end), it stays for apps that do.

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
  width = "text",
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
  width?: "text" | "wide" | "narrow"
  // Beside the text from 1024: contents, a course's places.
  rail?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  const column = cn("mx-auto w-full", width === "text" ? "max-w-170" : width === "narrow" ? "max-w-120" : "max-w-192")
  const body = rail ? (
    <div className="mx-auto flex w-full max-w-280 justify-center gap-12">
      <aside data-slot="course-frame-rail" className="w-50 shrink-0 max-lg:hidden">
        <div className="sticky top-6 pt-40">{rail}</div>
      </aside>
      <div className="w-full max-w-170 min-w-0">{children}</div>
    </div>
  ) : (
    children
  )
  const toolbar = bar && (
    <Toolbar aria-label={barLabel} className="max-w-full shadow-paper">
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
            <div className="flex flex-1 items-center justify-end gap-1 max-md:hidden">{tools}</div>
          </PageHeader>
        }
        floating={toolbar && <div className="absolute inset-x-0 bottom-3 flex justify-center px-3">{toolbar}</div>}
        className={className}
      >
        <div data-slot="course-frame" className={cn(rail ? "w-full" : column, bar && "pb-20")}>
          {body}
        </div>
      </AppShell>
    )

  const BackTag = back?.href ? "a" : "button"
  return (
    <div data-slot="course-frame" className={cn("min-h-svh bg-background", bar ? "pb-28" : "pb-24", className)}>
      <header className="flex h-14 items-center justify-between gap-2 px-4 md:px-6">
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
      <main className={cn(rail ? "w-full" : column, "px-5 pt-4 md:px-8 md:pt-8")}>{body}</main>
      {toolbar && <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center px-3 md:bottom-6">{toolbar}</div>}
    </div>
  )
}

// CourseHeading: a screen's own heading inside the frame: a quiet line
// above (where it sits), the title with something after it (a listen
// button), and a lead under it. size "page" (the default) sets the title on
// the book scale, 32 on a phone and 44 from 768, the lead at 18 and 20;
// size "task" (practice, an exam) sets it at 28 and 36, the lead at 15.
// CourseSection: a part of a screen under a heading at 24, 56 below what
// comes before it, with a quiet note or an action at the heading's end.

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
          className={cn(
            "font-medium text-foreground",
            page ? "text-[length:var(--text-book-title-sm)] leading-(--text-book-title-sm--line-height) tracking-(--text-book-title-sm--letter-spacing) md:text-[length:var(--text-book-title)] md:leading-(--text-book-title--line-height) md:tracking-(--text-book-title--letter-spacing)" : "text-[length:var(--text-book-task-sm)] leading-(--text-book-task-sm--line-height) tracking-(--text-book-task-sm--letter-spacing) md:text-[length:var(--text-book-task)] md:leading-(--text-book-task--line-height) md:tracking-(--text-book-task--letter-spacing)"
          )}
        >
          {title}
        </h1>
        {after && <div className="flex shrink-0 items-center gap-1 pt-1">{after}</div>}
      </div>
      {line && <p className={cn("text-muted-foreground", page ? "mt-4 text-[length:var(--text-book-lead-sm)] leading-(--text-book-lead-sm--line-height) md:text-[length:var(--text-book-lead)] md:leading-(--text-book-lead--line-height)" : "mt-2 text-[length:var(--text-touch)] leading-(--text-touch--line-height) leading-6")}>{line}</p>}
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
        <h2 className="text-[length:var(--text-book-section)] leading-(--text-book-section--line-height) tracking-(--text-book-section--letter-spacing) font-medium text-foreground">{title}</h2>
        {note && <span className="text-sm text-muted-foreground tabular-nums">{note}</span>}
        {action}
      </div>
      {children}
    </section>
  )
}

export { CourseFrame, CourseHeading, CourseSection, type CourseFrameSidebar }

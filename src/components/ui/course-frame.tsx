"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronLeftIcon } from "@/components/icons"
import { AppShell, type AppShellBrand, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Toolbar } from "@/components/ui/toolbar"

// Course Frame: the frame of a course's screens, with or without a sidebar,
// from the same content. Without one (the default) the page has no chrome
// but a quiet top row: back to where you came from on the left (a ghost
// button with its chevron), the app's tools and the theme on the right; the
// content sits in one column under it, 640 wide (text), 768 (wide) or 480
// (narrow, for one card at a time), 20
// from the edges on a phone. With sidebar, the same content sits in App
// Shell's sidebar look: the brand, Search and the course's nav (Home,
// Lessons, Practice, the library), the trail in the panel's top row with
// the tools at its end. bar is an optional António Toolbar floating at the
// foot for a task's own actions (End, the score, the timer, Hand in): fixed
// 16 above the window's foot without a sidebar (24 from 768), and over the
// panel's foot with one. Content leaves room for it.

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
  tools,
  bar,
  barLabel = "Actions",
  width = "text",
  className,
  children,
}: {
  sidebar?: CourseFrameSidebar
  back?: { label: string; href?: string; onClick?: () => void }
  tools?: React.ReactNode
  bar?: React.ReactNode
  barLabel?: string
  width?: "text" | "wide" | "narrow"
  className?: string
  children: React.ReactNode
}) {
  const column = cn("mx-auto w-full", width === "text" ? "max-w-160" : width === "narrow" ? "max-w-120" : "max-w-192")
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
            <div className="flex flex-1 items-center justify-end gap-1">{tools}</div>
          </PageHeader>
        }
        floating={toolbar && <div className="absolute inset-x-0 bottom-3 flex justify-center px-3">{toolbar}</div>}
        className={className}
      >
        <div data-slot="course-frame" className={cn(column, bar && "pb-20")}>
          {children}
        </div>
      </AppShell>
    )

  const BackTag = back?.href ? "a" : "button"
  return (
    <div data-slot="course-frame" className={cn("min-h-svh bg-background", bar ? "pb-28" : "pb-16", className)}>
      <header className={cn(column, "flex items-center justify-between gap-2 px-5 pt-4", width !== "wide" && "md:max-w-240")}>
        {back ? (
          <Button variant="ghost" size="sm" className="-ms-2" nativeButton={BackTag === "button"} render={<BackTag href={back.href} onClick={back.onClick} />}>
            <ChevronLeftIcon />
            {back.label}
          </Button>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1">
          {tools}
          <ThemeToggle />
        </div>
      </header>
      <main className={cn(column, "px-5 pt-6 md:pt-10")}>{children}</main>
      {toolbar && <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center px-3 md:bottom-6">{toolbar}</div>}
    </div>
  )
}

// CourseHeading: a screen's own heading inside the frame: an eyebrow (where
// it sits), the title at 24 with something after it (a listen button), and
// a quiet line. CourseSection: a part of a screen under a heading at 15,
// with a quiet note or an action at the heading's end, 16 above its content.

function CourseHeading({
  eyebrow,
  title,
  after,
  line,
  lang,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  after?: React.ReactNode
  line?: React.ReactNode
  lang?: string
  className?: string
}) {
  return (
    <div data-slot="course-heading" className={cn("flex flex-col gap-1", className)}>
      {eyebrow && <p className="text-xs font-medium text-muted-foreground">{eyebrow}</p>}
      <div className="flex items-center gap-3">
        <h1 lang={lang} className="text-2xl font-medium text-foreground">{title}</h1>
        {after}
      </div>
      {line && <p className="text-sm text-muted-foreground">{line}</p>}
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
    <section data-slot="course-section" className={cn("flex flex-col gap-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base font-medium text-foreground">{title}</h2>
        {note && <span className="text-xs text-muted-foreground">{note}</span>}
        {action}
      </div>
      {children}
    </section>
  )
}

export { CourseFrame, CourseHeading, CourseSection, type CourseFrameSidebar }

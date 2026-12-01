"use client"

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react"

import { AsteriskIcon, CalendarIcon, HomeIcon, SchoolIcon, UsersIcon } from "@/components/icons"
import { AppShell } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { PageHeader } from "@/components/ui/page-header"
import { Text } from "@/components/ui/text"

// The Layout page's drawings: the real App Shell at its own size (1120 by
// 700) zoomed to half, inert, with a tag on each region naming it and its
// width as laid out. The regions are found by the piece's own slots, so a
// region the window's width takes away (the sidebar on a phone, the aside
// below 1024) has no tag.

type Region = { name: string; find: (shell: HTMLElement) => HTMLElement | null; width?: boolean }

const regions: Record<"strip" | "rail", Region[]> = {
  strip: [
    { name: "Sidebar", find: (shell) => shell.querySelector<HTMLElement>("[data-slot=app-shell-strip-sidebar]")?.parentElement ?? null, width: true },
    { name: "Panel", find: (shell) => shell.querySelector<HTMLElement>("[data-slot=app-shell-panel] > main") },
    { name: "Aside", find: (shell) => shell.querySelector<HTMLElement>("[data-slot=app-shell-aside]"), width: true },
  ],
  rail: [
    { name: "Rail", find: (shell) => shell.querySelector<HTMLElement>("[data-slot=sidebar-container]"), width: true },
    { name: "Panel", find: (shell) => shell.querySelector<HTMLElement>("main") },
  ],
}

const zoom = 0.5

type Tag = { name: string; left: number; top: number; width: number | null }

const nav = [
  { label: "Overview", icon: HomeIcon },
  { label: "Bookings", icon: CalendarIcon, active: true },
  { label: "Schools", icon: SchoolIcon },
  { label: "Instructors", icon: UsersIcon },
]

function LayoutShell({ look }: { look: "strip" | "rail" }) {
  const frame = useRef<HTMLDivElement>(null)
  const [tags, setTags] = useState<Tag[]>([])

  useLayoutEffect(() => {
    const element = frame.current
    if (!element) return
    const place = () => {
      const box = element.getBoundingClientRect()
      const next: Tag[] = []
      for (const region of regions[look]) {
        const found = region.find(element)
        if (!found) continue
        const rect = found.getBoundingClientRect()
        if (rect.width === 0) continue
        next.push({
          name: region.name,
          left: rect.left - box.left + rect.width / 2,
          top: rect.top - box.top + rect.height / 2,
          width: region.width ? Math.round(parseFloat(getComputedStyle(found).width)) : null,
        })
      }
      setTags(next)
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(element)
    return () => observer.disconnect()
  }, [look])

  return (
    <div className="relative h-87.5 w-140 max-w-full overflow-hidden rounded-lg border">
      <div ref={frame} inert style={{ width: 1120, height: 700, zoom } as CSSProperties}>
        <AppShell
          id={`layout-${look}`}
          look={look}
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={nav.map(({ label, icon, active }) => ({ label, icon: look === "rail" ? icon : undefined, active }))}
          settings={look === "strip" ? { label: "Settings" } : undefined}
          title={look === "rail" ? "Bookings" : undefined}
          defaultSidebarOpen={look === "strip"}
          header={
            look === "strip" ? (
              <PageHeader look="toprow">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbSection>Bookings</BreadcrumbSection>
                    <BreadcrumbPage>This week</BreadcrumbPage>
                  </BreadcrumbList>
                </Breadcrumb>
              </PageHeader>
            ) : undefined
          }
          contentAlign="top"
          aside={look === "strip" ? { title: "Coach notes", children: <Text>Low tide this morning.</Text> } : undefined}
        >
          <Text>Lessons booked for this week.</Text>
        </AppShell>
      </div>
      {tags.map(({ name, left, top, width }) => (
        <Badge
          key={name}
          data-region={name}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 tabular-nums"
          style={{ left, top }}
        >
          {width === null ? name : `${name}, ${width}`}
        </Badge>
      ))}
    </div>
  )
}

export { LayoutShell }

"use client"

import { useLayoutEffect, useState } from "react"
import { cn } from "cn"

import { TableWithFiltersBlock } from "@/components/blocks/table-with-filters"
import { StageThemeProvider } from "@/components/ui/stage-theme"

// The Phone section at the foot of /library/app-shell: App Shell's two phone
// layouts, the menu button (the default) and the dock, live in 390 by 844
// frames, Day and Night, each with Table with filters (Bookings). Each frame
// is a page of its own, so the shell sees a phone's window.

type Layout = "menu" | "dock"

const layouts: { layout: Layout; name: string; line: string }[] = [
  {
    layout: "menu",
    name: "Menu button, the default",
    line: "The mark, the menu, the page's name and Search's icon at the top. The menu opens the sidebar's tree in a Sheet.",
  },
  {
    layout: "dock",
    name: "Dock",
    line: "A bar at the foot with the first four sections and Menu, which opens the rest in a Sheet. phoneLayout={{ layout: \"dock\" }}.",
  },
]

const isLayout = (value: string | null): value is Layout => value === "menu" || value === "dock"

// One frame's page: the block in the layout and theme its address asks for.
function PhoneFrame() {
  const [frame, setFrame] = useState<{ layout: Layout; theme: "light" | "dark" } | null>(null)

  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const layout = params.get("layout")
    // Read once before paint from the frame's own address.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFrame({ layout: isLayout(layout) ? layout : "menu", theme: params.get("theme") === "dark" ? "dark" : "light" })
  }, [])

  return (
    <div className={cn("h-dvh overflow-hidden bg-background text-foreground", frame?.theme ?? "invisible")}>
      {frame && (
        <StageThemeProvider theme={frame.theme}>
          <TableWithFiltersBlock phoneLayout={frame.layout} />
        </StageThemeProvider>
      )}
    </div>
  )
}

function PhoneLab() {
  return (
    <section aria-labelledby="phone-lab" className="mt-12 flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id="phone-lab" className="text-sm font-medium">
          Phone
        </h2>
        <p className="text-sm text-muted-foreground">
          App Shell on a phone, live at 390 by 844 in Day and Night. The menu button is the default: every App
          Shell and block uses it below 768. The dock is the other choice. Open a row for the right panel; the
          action opens the takeover.
        </p>
      </div>
      {layouts.map(({ layout, name, line }) => (
        <div key={layout} className="flex flex-col gap-3 rounded-xl border border-border p-6">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">{name}</p>
            <p className="text-xs text-muted-foreground">{line}</p>
          </div>
          <div className="flex flex-wrap gap-6">
            {(["light", "dark"] as const).map((theme) => (
              <div key={theme} className="flex flex-col gap-2">
                <p className="text-xs text-muted-foreground">{theme === "light" ? "Day" : "Night"}</p>
                <iframe
                  src={`/library/app-shell/phone?layout=${layout}&theme=${theme}`}
                  title={`${name}, ${theme === "light" ? "Day" : "Night"}`}
                  className="h-211 w-97.5 max-w-full rounded-xl border border-border bg-background"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export { PhoneFrame, PhoneLab }

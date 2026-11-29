"use client"

import { useLayoutEffect, useState } from "react"
import { cn } from "cn"

import { TableWithFiltersBlock } from "@/components/blocks/table-with-filters"
import type { AppShellPhoneLayout } from "@/components/ui/app-shell"
import { StageThemeProvider } from "@/components/ui/stage-theme"

// The Phone lab at the foot of /library/app-shell: three phone layouts for
// App Shell, A, B and C, live in 390 by 844 frames, Day and Night, each with
// Table with filters (Bookings). Each frame is a page of its own, so the
// shell sees a phone's window. Picked by letter; no block uses one yet.

type Layout = AppShellPhoneLayout["layout"]

const layouts: { letter: string; layout: Layout; name: string; line: string }[] = [
  {
    letter: "A",
    layout: "drawer",
    name: "Top bar and drawer",
    line: "Menu, the page's name and one action. The menu opens the whole sidebar from the left.",
  },
  {
    letter: "B",
    layout: "tabs",
    name: "Bottom tab bar",
    line: "Four sections as tabs at the foot; More opens the rest and the account. The page's name and one action on top.",
  },
  {
    letter: "C",
    layout: "switcher",
    name: "Title switcher",
    line: "The page's name opens the sections in a Popup; one action and the account beside it. No drawer.",
  },
]

const isLayout = (value: string | null): value is Layout =>
  value === "drawer" || value === "tabs" || value === "switcher"

// One frame's page: the block in the layout and theme its address asks for.
function PhoneFrame() {
  const [frame, setFrame] = useState<{ layout: Layout; theme: "light" | "dark" } | null>(null)

  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const layout = params.get("layout")
    // Read once before paint from the frame's own address.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFrame({ layout: isLayout(layout) ? layout : "drawer", theme: params.get("theme") === "dark" ? "dark" : "light" })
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
          Three layouts for App Shell on a phone, live at 390 by 844 in Day and Night, to pick by letter. Open a row
          for the right panel; the action opens the takeover. No block uses one yet.
        </p>
      </div>
      {layouts.map(({ letter, layout, name, line }) => (
        <div key={letter} className="flex flex-col gap-3 rounded-xl border border-border p-6">
          <div className="flex flex-col gap-1">
            <p className="text-sm">
              <span className="font-medium">{letter}</span> {name}
            </p>
            <p className="text-xs text-muted-foreground">{line}</p>
          </div>
          <div className="flex flex-wrap gap-6">
            {(["light", "dark"] as const).map((theme) => (
              <div key={theme} className="flex flex-col gap-2">
                <p className="text-xs text-muted-foreground">{theme === "light" ? "Day" : "Night"}</p>
                <iframe
                  src={`/library/app-shell/phone?layout=${layout}&theme=${theme}`}
                  title={`${letter}, ${name}, ${theme === "light" ? "Day" : "Night"}`}
                  className="h-[844px] w-[390px] max-w-full rounded-xl border border-border bg-background"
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

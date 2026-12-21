"use client"

import { useLayoutEffect, useState } from "react"
import { cn } from "cn"

import { TableWithFiltersBlock } from "@/components/blocks/table-with-filters"
import { StageThemeProvider } from "@/components/ui/stage-theme"

type Layout = "menu" | "dock"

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

export { PhoneFrame }

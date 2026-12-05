import { ThemeToggle } from "@/components/ui/theme-toggle"

import { Row } from "./row"

// The switch on its own, then at the end of a top strip as an app places it.
function ThemeToggleDemo() {
  return (
    <>
      <Row label="Default">
        <ThemeToggle />
      </Row>
      <Row label="In a top strip">
        <div className="flex h-10 w-full max-w-md items-center justify-between rounded-lg border px-3">
          <span className="text-sm text-muted-foreground">Bookings</span>
          <ThemeToggle />
        </div>
      </Row>
    </>
  )
}

export { ThemeToggleDemo }

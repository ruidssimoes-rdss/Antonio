"use client"

import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { MoonIcon, SunIcon } from "@/components/icons"

// Remembers the choice; follows the Mac's setting until one is made.
function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch between light and dark"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <MoonIcon className="size-3.5 dark:hidden" strokeWidth={16 / 14} />
      <SunIcon className="hidden size-3.5 dark:block" strokeWidth={16 / 14} />
    </Button>
  )
}

export { ThemeToggle }

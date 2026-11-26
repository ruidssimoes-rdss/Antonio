"use client"

import { Button } from "@/components/ui/button"
import { MoonIcon, SunIcon } from "@/components/icons"

function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch between light and dark"
      onClick={() => document.documentElement.classList.toggle("dark")}
    >
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </Button>
  )
}

export { ThemeToggle }

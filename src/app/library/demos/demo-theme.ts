"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { useStageTheme } from "@/components/ui/stage-theme"

const noop = () => () => {}

// The theme for a demo that can switch Day and Night on its own. It starts on
// the stage's theme where there is a stage, else on the site's. Until the
// demo picks one itself, a demo outside a stage puts no theme class on its
// box, so it follows the site as it changes, with no flash on load.
function useDemoTheme(picked: boolean | null = null) {
  const stage = useStageTheme()
  const { resolvedTheme } = useTheme()
  const mounted = React.useSyncExternalStore(noop, () => true, () => false)
  const followed = stage ? stage.startsWith("dark") : mounted && resolvedTheme === "dark"
  const night = picked ?? followed
  const themeClass = picked === null && !stage ? undefined : night ? "dark" : "light"
  return { night, themeClass }
}

export { useDemoTheme }

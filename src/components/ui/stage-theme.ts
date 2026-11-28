"use client"

import * as React from "react"
import { cn } from "cn"

// A stage (the Library preview, the Foundations and Motion stages) can show
// its pieces in Day or Night whatever the site is in, with .dark or .light on
// its own box. Popups render in a portal outside that box, so the stage also
// passes its theme down by context, and each portalled popup puts the same
// class on its portal element, the outermost one, so its backdrop, positioner
// and popup all take it. Outside a stage there is no theme and nothing
// changes.

type StageTheme = "dark" | "light" | null

const StageThemeContext = React.createContext<StageTheme>(null)

function StageThemeProvider({ theme, children }: { theme: StageTheme; children: React.ReactNode }) {
  return React.createElement(StageThemeContext.Provider, { value: theme }, children)
}

// The classes for a portal element: the theme, always named ("light" too, so
// Day comes back under a Night site), and the text colour read inside it.
function useStageTheme() {
  const theme = React.useContext(StageThemeContext)
  return theme ? `${theme} text-foreground` : undefined
}

// Joins the stage classes with a portal's own className, which may be a
// function of its state.
function withStageTheme<S>(
  stage: string | undefined,
  className: string | ((state: S) => string | undefined) | undefined
) {
  if (!stage) return className
  return typeof className === "function" ? (state: S) => cn(stage, className(state)) : cn(stage, className)
}

export { StageThemeProvider, useStageTheme, withStageTheme }
export type { StageTheme }

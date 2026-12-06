"use client"

import { useLayoutEffect, useState } from "react"
import { cn } from "cn"

import { StageThemeProvider } from "@/components/ui/stage-theme"

import { getScreen } from "./screens"

// A worked screen shows in a frame of its own (/patterns/<slug>/preview),
// as a block does, so App Shell answers the frame's width, not the
// window's. The pattern page (view.tsx) sends the theme and which version
// to show (before or after the rules); the frame says when it is ready.

type Theme = "dark" | "light"
type Version = "before" | "after"

type ToFrame = { type: "antonio-pattern"; theme: Theme; version: Version }
type FromFrame = { type: "antonio-pattern-ready" }

function isToFrame(data: unknown): data is ToFrame {
  return typeof data === "object" && data !== null && "type" in data && data.type === "antonio-pattern"
}

// Inside the frame: the screen, in the theme and version the page asks for.
// Its first paint stays hidden until the address is read, so a Night page
// never shows a Day flash. Each version keeps its own state while the other
// shows.
function PatternFrame({ slug }: { slug: string }) {
  const screen = getScreen(slug)
  const [theme, setTheme] = useState<Theme | null>(null)
  const [version, setVersion] = useState<Version>("after")

  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search)
    // Read once before paint from the frame's own address.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(params.get("theme") === "dark" ? "dark" : "light")
    setVersion(params.get("version") === "before" ? "before" : "after")
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || !isToFrame(event.data)) return
      setTheme(event.data.theme)
      setVersion(event.data.version)
    }
    window.addEventListener("message", onMessage)
    window.parent?.postMessage({ type: "antonio-pattern-ready" } satisfies FromFrame, window.location.origin)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  if (!screen) return null
  const { Before, After } = screen

  return (
    <div className={cn("h-dvh overflow-hidden bg-background text-foreground", theme ?? "invisible")}>
      <StageThemeProvider theme={theme}>
        {theme && (
          <>
            <div className={cn("h-full", version !== "before" && "hidden")}>
              <Before />
            </div>
            <div className={cn("h-full", version !== "after" && "hidden")}>
              <After />
            </div>
          </>
        )}
      </StageThemeProvider>
    </div>
  )
}

export { PatternFrame }

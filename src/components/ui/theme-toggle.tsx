"use client"

import { flushSync } from "react-dom"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { MoonIcon, SunIcon } from "@/components/icons"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Theme Toggle: a ghost icon button that switches Day and Night. Not a
// shadcn piece. It works inside next-themes' ThemeProvider set up as
// António's install sets it: attribute "class", value { light:
// "theme-light", dark: "dark" }, enableSystem.

// look "dusk" is for a site: the circle goes slower, with a ring of dusk at
// its edge when Night comes and of dawn when Day does. Use one look per app.

// The classes the ThemeProvider puts on <html> for each theme.
const themeClass = { light: "theme-light", dark: "dark" }

// The ring of look "dusk": the sky's colours over the last 190px of the
// circle, drawn on a canvas that is captured with the page as it changes.
const sky = {
  dark: [[56, 63, 120], [148, 104, 150], [240, 150, 110], [255, 206, 150]],
  light: [[190, 214, 240], [255, 226, 180], [246, 170, 120], [120, 100, 150]],
}
const duskMs = 900
const duskCss = `
::view-transition-group(antonio-dusk){z-index:2}
::view-transition-old(antonio-dusk){display:none}
::view-transition-new(antonio-dusk){animation:none;mix-blend-mode:normal}`

function drawDusk(canvas: HTMLCanvasElement, x: number, y: number, radius: number, colours: number[][]) {
  const context = canvas.getContext("2d")
  if (!context || radius <= 0) return
  context.clearRect(0, 0, canvas.width, canvas.height)
  const ring = context.createRadialGradient(x, y, Math.max(0, radius - 190), x, y, radius + 40)
  const tint = (colour: number[], strength: number) => `rgb(${colour.join(" ")} / ${strength})`
  ring.addColorStop(0, tint(colours[0], 0))
  colours.forEach((colour, i) => ring.addColorStop(0.3 + i * 0.17, tint(colour, 0.95)))
  ring.addColorStop(1, tint(colours[3], 0))
  context.fillStyle = ring
  context.fillRect(0, 0, canvas.width, canvas.height)
}

// Remembers the choice; follows the system setting until one is made.
// The new theme grows as a circle from the button to the farthest corner,
// 400ms on the even curve. Without view transitions, or with reduced motion, it swaps at once.
function ThemeToggle({ look = "plain", className }: { look?: "plain" | "dusk"; className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()

  function toggle(button: HTMLButtonElement) {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    const reduce = prefersReducedMotion(button)
    const root = document.documentElement

    function apply() {
      flushSync(() => setTheme(next))
      root.classList.remove(themeClass.light, themeClass.dark)
      root.classList.add(themeClass[next])
      root.style.colorScheme = next
    }

    if (!document.startViewTransition || reduce) {
      // At once: every transition is held off until a layout read has put the
      // new theme on screen. The theme library's own hold ends before Firefox
      // restyles, so there its controls faded their colours for 150.
      const hold = document.createElement("style")
      hold.textContent = "*,*::before,*::after{transition:none!important}"
      document.head.append(hold)
      // A toggle in a reduced motion scope (a Motion stage's switch) marks
      // the page reduced for the swap, so code that moves on a theme change
      // outside the scope (the mark's recolour) swaps at once too.
      const mark = !root.hasAttribute("data-reduced-motion")
      if (mark) root.setAttribute("data-reduced-motion", "")
      apply()
      void document.body.offsetHeight
      requestAnimationFrame(() => {
        hold.remove()
        if (mark) root.removeAttribute("data-reduced-motion")
      })
      return
    }

    // Look dusk: a canvas over the page, there only for the change.
    const dusk = look === "dusk" ? document.createElement("canvas") : null
    const rules = document.createElement("style")
    if (dusk) {
      dusk.width = window.innerWidth
      dusk.height = window.innerHeight
      dusk.style.cssText = "position:fixed;inset:0;pointer-events:none;view-transition-name:antonio-dusk"
      rules.textContent = duskCss
    }

    // The new snapshot must already be the new theme.
    const transition = document.startViewTransition(() => {
      apply()
      if (dusk) document.body.append(rules, dusk)
    })

    transition.ready.then(() => {
      const { top, left, width, height } = button.getBoundingClientRect()
      const x = left + width / 2
      const y = top + height / 2
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
      const reveal = root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: dusk ? duskMs : motionMs("--duration-theme", 400),
          easing: getComputedStyle(root).getPropertyValue("--ease-even").trim() || "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      )
      if (!dusk) return
      // The ring follows the same curve as the circle's edge.
      const follow = () => {
        const at = reveal.effect?.getComputedTiming().progress
        if (typeof at === "number") drawDusk(dusk, x, y, radius * at, sky[next])
        if (reveal.playState === "running") requestAnimationFrame(follow)
      }
      follow()
    })
    if (dusk) {
      void transition.finished.finally(() => {
        dusk.remove()
        rules.remove()
      })
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch between light and dark"
      className={className}
      onClick={(event) => toggle(event.currentTarget)}
    >
      <MoonIcon className="size-3.5 dark:hidden" />
      <SunIcon className="hidden size-3.5 dark:block" />
    </Button>
  )
}

export { ThemeToggle }

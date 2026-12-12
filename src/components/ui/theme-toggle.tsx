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

// The classes the ThemeProvider puts on <html> for each theme.
const themeClass = { light: "theme-light", dark: "dark" }

// Remembers the choice; follows the system setting until one is made.
// The new theme grows as a circle from the button to the farthest corner,
// 400ms on the even curve. Without view transitions, or with reduced motion, it swaps at once.
function ThemeToggle({ className }: { className?: string }) {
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

    // The new snapshot must already be the new theme.
    const transition = document.startViewTransition(apply)

    transition.ready.then(() => {
      const { top, left, width, height } = button.getBoundingClientRect()
      const x = left + width / 2
      const y = top + height / 2
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: motionMs("--duration-theme", 400),
          easing: getComputedStyle(root).getPropertyValue("--ease-even").trim() || "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    })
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

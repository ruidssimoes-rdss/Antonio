"use client"

import * as React from "react"

// Room for a touch keyboard, for a piece as tall as the window. The keyboard
// covers the foot of the window, and Safari then pushes the page up to show
// the field and shrinks innerHeight to match. So what is covered is told from
// 100dvh (`full`, a hidden h-dvh element), which stays as it was, and set on
// `root` as --chat-keyboard. Where the piece fills the window it stays at the
// top of what can be seen: as the page itself, or laid over one, which keeps
// its place. In a longer page it only gets shorter. `onChange` runs when the
// height has changed: scrolling back to read is left alone.
function useTouchKeyboard(root: React.RefObject<HTMLElement | null>, full: React.RefObject<HTMLElement | null>, onChange: (smooth: boolean) => void) {
  React.useEffect(() => {
    const view = window.visualViewport
    if (!view) return
    let covered = 0
    let shift = 0
    let fills = false
    let over = false
    let frame = 0
    let until = 0
    const fit = () => {
      const chat = root.current
      if (!chat) return
      const whole = full.current?.offsetHeight ?? window.innerHeight
      // Zoomed in by pinching, the view is smaller for another reason.
      const now = view.scale > 1.01 ? 0 : Math.max(0, Math.round(whole - view.height))
      if (now && !covered) {
        // Told from the layout alone: Safari may have moved the page already.
        let start = 0
        over = false
        for (let part: Element | null = chat; part instanceof HTMLElement && !over; part = part.offsetParent) {
          const { position, top } = getComputedStyle(part)
          over = position === "fixed"
          start += over ? parseFloat(top) || 0 : part.offsetTop
        }
        // Over a page, how long it is and where it stands say nothing. As the
        // page, Safari's own bars can leave it a little longer than the window.
        const alone = over || document.documentElement.scrollHeight - whole < 120
        fills = alone && Math.abs(start) < 2 && Math.abs(chat.offsetHeight - whole) < 2
      }
      const changed = now !== covered
      covered = now
      if (changed) chat.style.setProperty("--chat-keyboard", `${covered}px`)
      if (fills) {
        if (!over && window.scrollY > 0 && performance.now() < until) window.scrollTo({ top: 0, behavior: "instant" })
        // Never further than the keyboard is tall, so nothing is left behind once it closes.
        const top = Math.min(view.offsetTop, covered)
        shift = covered ? Math.round(top - (chat.getBoundingClientRect().top - shift)) : 0
        chat.style.translate = shift ? `0 ${shift}px` : ""
        if (!covered) fills = false
      }
      if (changed) onChange(false)
    }
    // Safari can move the view once more after its last event, so it is
    // followed for a moment longer, and for as long as someone is typing.
    const settle = () => {
      fit()
      frame = performance.now() < until || (covered && root.current?.contains(document.activeElement)) ? requestAnimationFrame(settle) : 0
    }
    const follow = () => {
      until = performance.now() + 600
      if (frame) fit()
      else settle()
    }
    view.addEventListener("resize", follow)
    view.addEventListener("scroll", follow)
    window.addEventListener("scroll", follow, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      view.removeEventListener("resize", follow)
      view.removeEventListener("scroll", follow)
      window.removeEventListener("scroll", follow)
    }
  }, [root, full, onChange])
}

export { useTouchKeyboard }

"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp } from "@/components/ui/use-motion"

// Sky Hero: a picture the full height of the screen with the title in it, and
// the page as a sheet that slides up over it. The picture falls back as the
// sheet comes, and Sky Words light up one by one as they are scrolled to.
// It listens to whatever scrolls it: the page, or a box.
// Reduced motion: the picture stays put and the words are simply there.

function useScrolled(ref: React.RefObject<HTMLElement | null>, step: (box: { top: number; height: number }, view: { top: number; height: number }) => void) {
  const latest = React.useRef(step)
  React.useEffect(() => {
    latest.current = step
  })
  React.useEffect(() => {
    let frame = 0
    const still = window.matchMedia("(prefers-reduced-motion: reduce)")
    const read = () => {
      frame = 0
      const element = ref.current
      if (!element || still.matches || element.closest("[data-reduced-motion]")) return
      let scroller = element.parentElement
      while (scroller && !/auto|scroll/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
      const view = scroller && scroller !== document.body ? scroller.getBoundingClientRect() : { top: 0, height: window.innerHeight }
      latest.current(element.getBoundingClientRect(), view)
    }
    const later = () => {
      frame ||= requestAnimationFrame(read)
    }
    later()
    document.addEventListener("scroll", later, { capture: true, passive: true })
    window.addEventListener("resize", later)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("scroll", later, { capture: true })
      window.removeEventListener("resize", later)
    }
  }, [ref])
}

function SkyHero({
  picture,
  title,
  actions,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  // A light picture: the title on it is dark.
  picture: string
  title: string
  actions?: React.ReactNode
  // What stands on the sheet.
  children: React.ReactNode
}) {
  const top = React.useRef<HTMLDivElement>(null)
  const sky = React.useRef<HTMLImageElement>(null)
  const head = React.useRef<HTMLDivElement>(null)
  useScrolled(top, (box, view) => {
    const gone = Math.max(0, view.top - box.top)
    if (sky.current) sky.current.style.transform = `translateY(${gone * 0.35}px)`
    if (!head.current) return
    head.current.style.transform = `translateY(${gone * 0.5}px)`
    head.current.style.opacity = String(clamp(1 - gone / 260, 0, 1))
  })
  return (
    <section data-slot="sky-hero" data-register="site" className={cn("w-full", className)} {...props}>
      <div ref={top} className="relative h-130 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={sky} src={picture} alt="" className="absolute inset-0 size-full object-cover" />
        <div ref={head} className="light absolute inset-x-0 top-[18%] flex flex-col items-center gap-6 px-6 text-center text-foreground">
          <h1 aria-label={title} className="max-w-150 text-hero font-(--weight-display) text-balance max-sm:text-display-lg">
            {title.split(" ").map((word, i) => (
              <span key={i} aria-hidden="true">
                <span style={{ animationDelay: `${i * 90}ms` }} className="inline-block animate-in fade-in-0 blur-in-sm fill-mode-both slide-in-from-bottom-2 duration-theme ease-drum motion-reduce:animate-none">
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          {actions}
        </div>
      </div>
      <div className="relative -mt-14 rounded-t-3xl bg-background px-6 pt-12 pb-10">{children}</div>
    </section>
  )
}

function SkyWords({ children, className, ...props }: Omit<React.ComponentProps<"p">, "children"> & { children: string }) {
  const text = React.useRef<HTMLParagraphElement>(null)
  useScrolled(text, (box, view) => {
    const words = text.current?.querySelectorAll<HTMLElement>("span") ?? []
    // Lit from when it comes in at the foot to when it stands in the middle.
    const read = clamp((view.top + view.height * 0.92 - box.top) / (view.height * 0.5), 0, 1.1)
    words.forEach((word, i) => (word.style.opacity = String(clamp(read * words.length - i, 0.25, 1))))
  })
  return (
    <p ref={text} data-slot="sky-words" className={cn("max-w-150 text-heading text-pretty", className)} {...props}>
      {children.split(" ").map((word, i) => (
        <span key={i} className="transition-opacity duration-quick">
          {word}{" "}
        </span>
      ))}
    </p>
  )
}

export { SkyHero, SkyWords }

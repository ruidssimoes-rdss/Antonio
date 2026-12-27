"use client"

import * as React from "react"
import { cn } from "cn"

import { useSize } from "@/components/ui/use-motion"

// Rising Lines: a sentence set large that comes up one line at a time, as the
// browser broke it, warming from sand to ink. Once on a page, for the
// sentence the page is about; Prose is for the rest. It is read whole by a
// screen reader. Reduced motion: it is simply there.

function RisingLines({
  text,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  text: string
  // Under it, once the last line is up: who said it.
  children?: React.ReactNode
}) {
  const [root, { width }] = useSize<HTMLDivElement>()
  const measure = React.useRef<HTMLParagraphElement>(null)
  const [lines, setLines] = React.useState<string[]>([])
  const [up, setUp] = React.useState(false)
  // Words are set once unseen; a line is every word that stands level.
  React.useEffect(() => {
    const read = () => {
      let top = -99
      const found: string[] = []
      for (const word of measure.current?.children ?? []) {
        const at = (word as HTMLElement).offsetTop
        if (Math.abs(at - top) > 4) found.push("")
        top = at
        found[found.length - 1] += word.textContent
      }
      setLines(found)
    }
    const frame = requestAnimationFrame(read)
    return () => cancelAnimationFrame(frame)
  }, [width, text])
  React.useEffect(() => {
    if (!root.current) return
    const watch = new IntersectionObserver(([entry]) => entry?.isIntersecting && setUp(true), { threshold: 0.4 })
    watch.observe(root.current)
    return () => watch.disconnect()
  }, [root])
  const type = "text-display tracking-tight text-pretty"
  return (
    <div ref={root} data-slot="rising-lines" className={cn("relative w-full max-w-170", className)} {...props}>
      <p ref={measure} aria-hidden="true" className={cn(type, "invisible absolute inset-x-0 top-0")}>
        {text.split(" ").map((word, i) => (
          <span key={i}>{word} </span>
        ))}
      </p>
      <p className="sr-only">{text}</p>
      <p aria-hidden="true" className={type}>
        {lines.map((line, i) => (
          <span key={i} className="-mb-1 block overflow-hidden pb-1">
            <span
              style={{ transitionDelay: `${i * 95}ms` }}
              className={cn("block whitespace-nowrap transition-[translate,color] duration-1000 ease-drum motion-reduce:translate-y-0 motion-reduce:transition-none", up ? "text-foreground" : "translate-y-full text-warning")}
            >
              {line}
            </span>
          </span>
        ))}
      </p>
      {children && (
        <div style={{ transitionDelay: `${lines.length * 95 + 350}ms` }} className={cn("mt-5 text-sm transition-opacity duration-theme ease-even motion-reduce:opacity-100", !up && "opacity-0")}>
          {children}
        </div>
      )}
    </div>
  )
}

export { RisingLines }

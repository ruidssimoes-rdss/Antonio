"use client"

import Link from "next/link"
import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "cn"

// The two strips that move you sideways through a section: chips for its
// groups, and tabs in the title's own type for the pages of one. Both run
// off the edge of a small screen and bring the current one into view.

const chip =
  "flex relative h-9 shrink-0 items-center rounded-full bg-bar px-3.5 text-sm outline-none transition-colors duration-quick ease-even after:absolute after:inset-x-0 after:-inset-y-1 hover:bg-lit focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid aria-[current]:bg-primary aria-[current]:text-primary-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground wide:h-8 wide:px-3"

function Strip({ label, at, className, children }: { label: string; at?: string; className?: string; children: ReactNode }) {
  const strip = useRef<HTMLElement>(null)
  useEffect(() => {
    const box = strip.current
    const on = box?.querySelector<HTMLElement>("[aria-current],[aria-pressed=true]")
    if (box && on) box.scrollLeft = on.offsetLeft - (box.clientWidth - on.offsetWidth) / 2
  }, [at])
  return (
    <nav ref={strip} aria-label={label} className={cn("relative -mx-4 shrink-0 site-strip gap-1.5 px-4 py-1 wide:-mx-1 wide:px-1", className)}>
      {children}
    </nav>
  )
}

function Tabs({ label, list, at }: { label: string; list: { href: string; name: string }[]; at: string }) {
  return (
    <Strip label={label} at={at} className="gap-0">
      {list.map(({ href, name }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === at ? "page" : undefined}
          className="flex h-11 shrink-0 items-center rounded-md pr-5 text-heading font-medium tracking-(--text-heading--letter-spacing) text-faint outline-none hover:text-foreground focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid aria-[current]:text-foreground"
        >
          {name}
        </Link>
      ))}
    </Strip>
  )
}

export { chip, Strip, Tabs }

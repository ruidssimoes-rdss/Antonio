"use client"

import Link from "next/link"
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { BlockMiniature } from "@/app/blocks/overview"
import { PieceMini } from "@/app/library/miniatures"

import { Rule } from "./detail"
import { focus } from "./example"
import { Fit } from "./fit"
import { navIcons } from "./nav-icons"

// A card: a thin edge around its picture and its name.
const card = "relative rounded-xl p-1 pb-0 inset-ring inset-ring-border"

// Its picture is the piece or the screen it is about, what it is given, or
// its own icon. An empty state sits in the middle of its screen, so it shows
// the whole of it.
type Card = { href: string; name: string; kind: string; slug: string; state?: string; picture?: ReactNode }

// A card's piece runs only near the window.
function Near({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el || near) return
    const observer = new IntersectionObserver((entries) => entries.some(({ isIntersecting }) => isIntersecting) && setNear(true), { rootMargin: "600px 0px" })
    observer.observe(el)
    return () => observer.disconnect()
  }, [near])
  return (
    <div ref={box} inert className="absolute inset-0 overflow-hidden rounded-[inherit]">
      {near && children}
    </div>
  )
}

function Picture({ href, kind, slug, state, picture }: Card) {
  const Icon = navIcons[href]
  if (kind === "block") return <BlockMiniature cover={slug !== "empty-states"} fit={slug === "empty-states"} slug={slug} state={state} />
  if (kind === "piece" || picture) return <Fit>{picture ?? <PieceMini slug={slug} />}</Fit>
  return <div className="flex size-full items-center justify-center">{Icon && <Icon className="size-6" />}</div>
}

// Equal cards, the piece on fabric and its name under it.
function Cards({ cards, className }: { cards: Card[]; className?: string }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4", className)}>
      {cards.map((each) => {
        const { href, name } = each
        return (
        <li key={href} className={cn(card, "transition-shadow duration-quick ease-even hover:inset-ring-control-edge")}>
          <div className="aspect-48/25 rounded-lg inset-ring inset-ring-border site-fabric">
            <Near>
              <Picture {...each} />
            </Near>
          </div>
          <p className="truncate px-3 py-3 site-xs font-strong">{name}</p>
          <Link href={href} aria-label={name} className={cn("absolute inset-0 rounded-[inherit]", focus)} />
        </li>
        )
      })}
    </ul>
  )
}

// The Catalogue: every group in the order the list has it.
function Overview({ groups }: { groups: { name: string; cards: Card[] }[] }) {
  return (
    <div className="mx-auto max-w-376">
      <h1 className="sr-only">Catalogue</h1>
      {groups.map(({ name, cards }, index) => (
        <Fragment key={name}>
          {index > 0 && <Rule />}
          <section aria-labelledby={name.toLowerCase()}>
            <h2 id={name.toLowerCase()} className="scroll-mt-24 site-md font-strong">
              <Link href={`/catalogue/${name.toLowerCase()}`} className={cn("rounded-sm", focus)}>
                {name}
              </Link>
            </h2>
            <Cards cards={cards} className="mt-6 2xl:grid-cols-5" />
          </section>
        </Fragment>
      ))}
    </div>
  )
}

export { card, Cards, Overview }
export type { Card }

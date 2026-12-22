"use client"

import Link from "next/link"
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react"

import { BlockMiniature } from "@/app/blocks/overview"
import { PieceMini } from "@/app/library/miniatures"

import { Fit } from "./fit"
import { Rule } from "./piece-page"

// The Catalogue: every group in the order the list has it, each a grid of
// equal cards, the piece on fabric and its name under it.

type Card = { href: string; name: string; kind: string; slug: string }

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

function Overview({ groups }: { groups: { name: string; cards: Card[] }[] }) {
  return (
    <div className="mx-auto max-w-376">
      <h1 className="sr-only">Catalogue</h1>
      {groups.map(({ name, cards }, index) => (
        <Fragment key={name}>
          {index > 0 && <Rule />}
          <section aria-labelledby={name.toLowerCase()}>
            <h2 id={name.toLowerCase()} className="scroll-mt-24 site-md font-strong">
              {name}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {cards.map(({ href, name: title, kind, slug }) => (
                <li key={href} className="relative rounded-xl p-1 pb-0 inset-ring inset-ring-border transition-shadow duration-quick ease-even hover:inset-ring-control-edge">
                  <div className="aspect-48/25 rounded-lg inset-ring inset-ring-border site-fabric">
                    <Near>
                      {kind === "piece" ? (
                        <Fit>
                          <PieceMini slug={slug} />
                        </Fit>
                      ) : (
                        <BlockMiniature cover slug={slug} />
                      )}
                    </Near>
                  </div>
                  <p className="truncate px-3 py-3 site-xs font-strong">{title}</p>
                  <Link
                    href={href}
                    aria-label={title}
                    className="absolute inset-0 rounded-[inherit] outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid"
                  />
                </li>
              ))}
            </ul>
          </section>
        </Fragment>
      ))}
    </div>
  )
}

export { Overview }

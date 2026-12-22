"use client"

import Link from "next/link"
import { useEffect, useState, type ReactNode } from "react"
import { cn } from "cn"

import { ArrowLeftIcon, ArrowRightIcon, ListViewIcon } from "@/components/icons"

import { anchor, focus } from "./example"
import { Tip } from "./tip"

// The frame every page but the Catalogue shares: its name with the pages
// before and after it, one column of parts with a dotted rule between them,
// and the list of those parts beside it where there is room.

type Neighbour = { href: string; name: string } | undefined

const raised = "bg-background shadow-xs inset-ring inset-ring-control-edge transition-colors duration-quick ease-even hover:bg-muted"

function Step({ to, label, children }: { to: Neighbour; label: string; children: ReactNode }) {
  if (!to) return null
  return (
    <Tip label={to.name}>
      <Link href={to.href} aria-label={`${label}, ${to.name}`} className={cn("inline-flex size-7 items-center justify-center rounded-md text-quiet-foreground hover:text-muted-foreground pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-y-2 pointer-coarse:after:-inset-x-1 [&_svg]:size-4", raised, focus)}>
        {children}
      </Link>
    </Tip>
  )
}

const heading = "site-xl scroll-mt-24 font-strong"
const Rule = () => <div aria-hidden="true" className="my-10 site-dots md:my-12" />


// A part of the page, under its own rule: a heading the list beside the page links to.
function Part({ name, id = anchor(name), action, first = false, children }: { name: string; id?: string; action?: ReactNode; first?: boolean; children: ReactNode }) {
  return (
    <>
      {!first && <Rule />}
      <section aria-labelledby={id}>
        <div className="flex min-h-9 flex-wrap items-center justify-between gap-3">
          <h2 id={id} className={heading}>
            {name}
          </h2>
          {action && <div>{action}</div>}
        </div>
        <div className="mt-6">{children}</div>
      </section>
    </>
  )
}

// The parts of the page, beside it where there is room.
function OnThisPage({ parts }: { parts: { id: string; name: string }[] }) {
  const [at, setAt] = useState("")
  useEffect(() => {
    const read = () => {
      const passed = parts.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 140)
      setAt(passed.at(-1)?.id ?? "")
    }
    read()
    window.addEventListener("scroll", read, { passive: true })
    return () => window.removeEventListener("scroll", read)
  }, [parts])
  return (
    <nav aria-label="On this page" className="sticky top-24 mt-24 ml-8 hidden w-54 shrink-0 self-start 2xl:block">
      <p className="site-xs flex items-center gap-2 font-strong">
        <ListViewIcon className="size-4 text-quiet-foreground" />
        On this page
      </p>
      <ul className="mt-4 flex flex-col gap-2 border-l-2 border-border">
        {parts.map(({ id, name }) => (
          <li key={id} className="flex">
            <a
              href={`#${id}`}
              aria-current={at === id ? "location" : undefined}
              className={cn("site-sm -ml-0.5 border-l-2 border-transparent pl-3 font-strong text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground", focus)}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

const step = cn("site-sm inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-strong", raised, focus)

function Detail({ name, previous, next, parts = [], children }: { name: string; previous?: Neighbour; next?: Neighbour; parts?: { id: string; name: string }[]; children: ReactNode }) {
  return (
    <div className="flex">
      <article className="mx-auto w-full max-w-304 min-w-0">
        <header className="mb-10 flex items-start justify-between gap-2">
          <h1 className="site-title font-strong">{name}</h1>
          <div className="mt-0.75 flex shrink-0 items-center gap-2">
            <Step to={previous} label="Previous">
              <ArrowLeftIcon />
            </Step>
            <Step to={next} label="Next">
              <ArrowRightIcon />
            </Step>
          </div>
        </header>
        {children}
        {(previous || next) && (
          <>
            <Rule />
            <nav aria-label="Next pages" className="flex justify-between gap-3">
              {previous ? (
                <Link href={previous.href} className={step}>
                  <ArrowLeftIcon className="size-4 text-quiet-foreground" />
                  {previous.name}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={next.href} className={step}>
                  {next.name}
                  <ArrowRightIcon className="size-4 text-quiet-foreground" />
                </Link>
              )}
            </nav>
          </>
        )}
      </article>
      {parts.length > 1 && <OnThisPage parts={parts} />}
    </div>
  )
}

export { Detail, heading, Part, Rule }
export type { Neighbour }

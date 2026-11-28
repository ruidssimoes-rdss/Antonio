import Link from "next/link"
import type { Metadata } from "next"

import { ArrowUpRightIcon } from "@/components/icons"
import { PageScrollProgress } from "@/components/ui/scroll-progress"
import { PageTransition } from "@/app/page-transition"

import { behaviours } from "./motion"

export const metadata: Metadata = {
  title: "Motion",
  description: "Curves, springs and timings in António.",
}

// The index, in the Foundations overview's layout: twelve plates, four
// columns (three below 1024, two below 640), each a still drawing. Nothing
// moves on load or hover. One link covers the whole tile.
export default function Motion() {
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-[calc(1280px+3rem)] px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Motion</h1>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {behaviours.map(({ slug, name, why, Art }) => (
            <li key={slug} className="group relative flex min-w-0 flex-col">
              <div
                inert
                className="flex h-[150px] items-center justify-center overflow-hidden rounded-xl bg-accent ring-foreground/15 ring-inset group-hover:ring-1 group-has-[a:focus-visible]:ring-1"
              >
                <Art />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 text-sm font-medium">
                <span className="truncate">{name}</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-0 group-hover:opacity-100 group-has-[a:focus-visible]:opacity-100" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{why}</p>
              <Link href={`/motion/${slug}`} aria-label={name} className="absolute inset-0 rounded-xl" />
            </li>
          ))}
        </ul>
        <PageScrollProgress />
      </main>
    </PageTransition>
  )
}

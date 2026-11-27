import type { Metadata } from "next"
import Link from "next/link"

import { PageScrollProgress } from "@/components/ui/scroll-progress"

import { pieces } from "./pieces"

export const metadata: Metadata = {
  title: "Library",
  description: "Every António piece with its kinds, states and code.",
}

export default function Library() {
  return (
    <main className="mx-auto w-full max-w-[calc(1000px+3rem)] px-6 pb-24">
      <header className="flex flex-col gap-1.5 py-10">
        <h1 className="text-2xl font-medium tracking-tight">Library</h1>
        <p className="text-muted-foreground">
          {pieces.length} pieces, stock shadcn. Each page shows every kind and
          state, the code, and when to use it.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {pieces.map(({ slug, name, description }) => (
          <Link key={slug} href={`/library/${slug}`} className="group flex flex-col gap-1.5 rounded-md">
            <span className="font-medium underline-offset-4 group-hover:underline">{name}</span>
            <span className="text-muted-foreground">{description}</span>
          </Link>
        ))}
      </div>
      <PageScrollProgress />
    </main>
  )
}

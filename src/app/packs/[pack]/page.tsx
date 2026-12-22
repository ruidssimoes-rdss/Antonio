import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { add } from "@/app/get-started/install"
import { Detail } from "@/app/system/detail"
import { Install } from "@/app/system/install"
import { Cards } from "@/app/system/overview"
import { neighbours } from "@/app/system/places"
import { built, packOf, packs } from "@/catalogue"

export function generateStaticParams() {
  return packs.filter(({ slug }) => slug !== "base").map(({ slug }) => ({ pack: slug }))
}

export async function generateMetadata({ params }: PageProps<"/packs/[pack]">): Promise<Metadata> {
  const pack = packOf((await params).pack)
  return pack ? { title: `${pack.name} pack`, description: pack.line } : {}
}

// A pack: its own cards, then the command that adds them all. The params are
// read inside Suspense so a move between packs can show the frame at once.
export default function Pack({ params }: PageProps<"/packs/[pack]">) {
  return (
    <Suspense>
      <PackPage params={params} />
    </Suspense>
  )
}

async function PackPage({ params }: Pick<PageProps<"/packs/[pack]">, "params">) {
  const pack = packOf((await params).pack)
  if (!pack || pack.slug === "base") notFound()
  const cards = built.filter((item) => item.pack === pack.slug && (item.kind === "piece" || item.kind === "block")).map(({ path, name, kind, slug }) => ({ href: path, name, kind, slug }))
  return (
    <Detail name={pack.name} {...neighbours(`/packs/${pack.slug}`)}>
      <Cards cards={cards} />
      <Install command={add(["pack", pack.slug])} />
    </Detail>
  )
}
